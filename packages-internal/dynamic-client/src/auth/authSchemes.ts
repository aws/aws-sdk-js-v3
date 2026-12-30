import {
  AwsSdkSigV4ASigner,
  AwsSdkSigV4Signer,
  resolveAwsSdkSigV4AConfig,
  resolveAwsSdkSigV4Config,
} from "@aws-sdk/core/httpAuthSchemes";
import {
  DefaultIdentityProviderConfig,
  doesIdentityRequireRefresh,
  getHttpAuthSchemeEndpointRuleSetPlugin,
  getHttpSigningPlugin,
  HttpBearerAuthSigner,
  isIdentityExpired,
  memoizeIdentityProvider,
  NoAuthSigner,
} from "@smithy/core";
import { getSmithyContext, normalizeProvider } from "@smithy/core/client";
import { resolveParams } from "@smithy/core/endpoints";
import type {
  HandlerExecutionContext,
  HttpAuthOption,
  HttpAuthScheme,
  HttpAuthSchemeParameters,
  IdentityProviderConfig,
} from "@smithy/types";

import type { LoadedCustomization } from "../customizations/types";
import type { AuthSchemeSelection } from "./authSchemeSelection";

// CAUTION: declared here, not imported from ./authSchemeSelection, which is in the
// package entry chunk. A static import from this lazily loaded module back into the
// entry chunk is a chunk cycle.
const SIGV4 = "aws.auth#sigv4";
const SIGV4A = "aws.auth#sigv4a";
const BEARER = "smithy.api#httpBearerAuth";
const NO_AUTH = "smithy.api#noAuth";

/**
 * @internal
 */
interface AuthSchemeParameters extends HttpAuthSchemeParameters {
  region?: string;
}

/**
 * Builds the auth config resolvers and plugins of the generated
 * `httpAuthSchemeProvider.ts` for the selected schemes.
 *
 * @param selection - the schemes selected from the model.
 * @param defaultCredentials - the default credential provider factory, if any.
 * @param sigv4aDependency - `SignatureV4MultiRegion.sigv4aDependency`, for the
 *   endpoint rule set sigv4a to sigv4 fallback.
 *
 * @internal
 */
export function loadAuthSchemes(
  selection: AuthSchemeSelection,
  defaultCredentials?: (init: any) => any,
  sigv4aDependency: () => string = () => "none"
): LoadedCustomization {
  const { operations, used, signingNames, endpointRuleSetAuth } = selection;
  const usesSigV4 = used.includes(SIGV4) || used.includes(SIGV4A);
  const signingName = signingNames[SIGV4] ?? signingNames[SIGV4A];

  const httpAuthSchemes: HttpAuthScheme[] = [];
  if (used.includes(SIGV4)) {
    httpAuthSchemes.push({
      schemeId: SIGV4,
      identityProvider: (ipc: IdentityProviderConfig) => ipc.getIdentityProvider(SIGV4),
      signer: new AwsSdkSigV4Signer(),
    });
  }
  if (used.includes(SIGV4A)) {
    httpAuthSchemes.push({
      schemeId: SIGV4A,
      identityProvider: (ipc: IdentityProviderConfig) => ipc.getIdentityProvider(SIGV4A),
      signer: new AwsSdkSigV4ASigner(),
    });
  }
  if (used.includes(BEARER)) {
    httpAuthSchemes.push({
      schemeId: BEARER,
      identityProvider: (ipc: IdentityProviderConfig) => ipc.getIdentityProvider(BEARER),
      signer: new HttpBearerAuthSigner(),
    });
  }
  if (used.includes(NO_AUTH)) {
    httpAuthSchemes.push({
      schemeId: NO_AUTH,
      identityProvider: (ipc: IdentityProviderConfig) => ipc.getIdentityProvider(NO_AUTH) || (async () => ({})),
      signer: new NoAuthSigner(),
    });
  }

  const option = (schemeId: string, parameters: AuthSchemeParameters): HttpAuthOption => {
    if (schemeId === SIGV4 || schemeId === SIGV4A) {
      return {
        schemeId,
        signingProperties: { name: signingNames[schemeId], region: parameters.region },
        propertiesExtractor: (config: any, context: any) => ({ signingProperties: { config, context } }),
      };
    }
    return { schemeId };
  };

  const modeledProvider = (parameters: AuthSchemeParameters): HttpAuthOption[] =>
    (operations[parameters.operation!] ?? [NO_AUTH]).map((schemeId) => option(schemeId, parameters));

  const modeledParametersProvider = async (
    config: any,
    context: HandlerExecutionContext
  ): Promise<AuthSchemeParameters> => ({
    operation: getSmithyContext(context).operation as string,
    region: usesSigV4
      ? (await normalizeProvider(config.region)()) ||
        (() => {
          throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
        })()
      : undefined,
  });

  const httpAuthSchemeParametersProvider = endpointRuleSetAuth
    ? async (config: any, context: HandlerExecutionContext, input: object): Promise<AuthSchemeParameters> => {
        const parameters = await modeledParametersProvider(config, context);
        const instructionsFn = (getSmithyContext(context) as any)?.commandInstance?.constructor
          ?.getEndpointParameterInstructions;
        if (!instructionsFn) {
          throw new Error(`getEndpointParameterInstructions() is not defined on '${context.commandName!}'`);
        }
        const endpointParameters = await resolveParams(
          input as Record<string, unknown>,
          { getEndpointParameterInstructions: instructionsFn },
          config,
          context
        );
        return Object.assign(parameters, endpointParameters);
      }
    : modeledParametersProvider;

  const endpointRuleSetProvider =
    (endpointProvider: () => (parameters: any) => any) =>
    (parameters: AuthSchemeParameters): HttpAuthOption[] => {
      const options = modeledProvider(parameters);
      const authSchemes = endpointProvider()(parameters).properties?.authSchemes as any[] | undefined;
      let preferred = options;
      let endpointSigv4 = !authSchemes;
      let endpointSigv4a = false;
      if (authSchemes) {
        preferred = [];
        for (const scheme of authSchemes) {
          const { name: resolvedName, properties = {}, ...rest } = scheme;
          const name = resolvedName.toLowerCase();
          let schemeId: string;
          if (name === "sigv4a") {
            schemeId = SIGV4A;
            endpointSigv4a = true;
          } else if (name.startsWith("sigv4")) {
            schemeId = SIGV4;
            endpointSigv4 = true;
          } else {
            throw new Error(`Unknown HttpAuthScheme found in '@smithy.rules#endpointRuleSet': '${name}'`);
          }
          let authOption = options.find((o) => o.schemeId === schemeId);
          if (!authOption) {
            if (schemeId !== SIGV4A) {
              continue;
            }
            authOption = option(schemeId, parameters);
          }
          authOption.signingProperties = { ...authOption.signingProperties, ...rest, ...properties };
          if (!preferred.includes(authOption)) {
            preferred.push(authOption);
          }
        }
        // An endpoint requesting sigv4a without sigv4, such as an S3 Multi-Region Access Point, rejects sigv4.
        const sigv4Rejected = endpointSigv4a && !endpointSigv4;
        for (const authOption of options) {
          if (!preferred.includes(authOption) && !(sigv4Rejected && authOption.schemeId === SIGV4)) {
            preferred.push(authOption);
          }
        }
      }
      // sigv4a -> sigv4 fallback.
      if (endpointSigv4 && sigv4aDependency() === "none") {
        const sigv4aIndex = preferred.findIndex((o) => o.schemeId === SIGV4A);
        if (sigv4aIndex !== -1 && preferred.some((o) => o.schemeId === SIGV4)) {
          preferred.splice(sigv4aIndex, 1);
        }
      }
      return preferred;
    };

  return {
    resolveConfig: (input) => {
      let config: Record<string, any> = {};
      const httpAuthSchemeProvider = endpointRuleSetAuth
        ? endpointRuleSetProvider(() => config.endpointProvider)
        : modeledProvider;
      config = {
        ...input,
        credentials: input.credentials ?? (usesSigV4 ? defaultCredentials?.(input) : undefined),
        credentialDefaultProvider: input.credentialDefaultProvider ?? defaultCredentials,
        defaultSigningName: input.defaultSigningName ?? signingName,
        httpAuthSchemeProvider: input.httpAuthSchemeProvider ?? httpAuthSchemeProvider,
        httpAuthSchemes: input.httpAuthSchemes ?? httpAuthSchemes,
        authSchemePreference: normalizeProvider(input.authSchemePreference ?? []),
      };
      if (usesSigV4) {
        config = resolveAwsSdkSigV4Config(config as any) as Record<string, any>;
      }
      if (used.includes(SIGV4A)) {
        config = resolveAwsSdkSigV4AConfig(config as any) as Record<string, any>;
      }
      if (used.includes(BEARER)) {
        config.token = memoizeIdentityProvider(config.token, isIdentityExpired, doesIdentityRequireRefresh);
      }
      return config;
    },
    getPlugin: (config) => ({
      applyToStack: (stack) => {
        getHttpAuthSchemeEndpointRuleSetPlugin(config as any, {
          httpAuthSchemeParametersProvider,
          identityProviderConfigProvider: async (resolved: any) =>
            new DefaultIdentityProviderConfig({
              [SIGV4]: resolved.credentials,
              [SIGV4A]: resolved.credentials,
              [BEARER]: resolved.token,
            }),
        }).applyToStack(stack);
        getHttpSigningPlugin(config as any).applyToStack(stack);
      },
    }),
  };
}
