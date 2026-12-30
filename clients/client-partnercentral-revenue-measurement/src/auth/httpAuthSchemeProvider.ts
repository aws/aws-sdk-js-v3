// smithy-typescript generated code
import {
  AwsSdkSigV4AAuthInputConfig,
  AwsSdkSigV4AAuthResolvedConfig,
  AwsSdkSigV4APreviouslyResolved,
  AwsSdkSigV4AuthInputConfig,
  AwsSdkSigV4AuthResolvedConfig,
  AwsSdkSigV4PreviouslyResolved,
  resolveAwsSdkSigV4AConfig,
  resolveAwsSdkSigV4Config,
} from "@aws-sdk/core/httpAuthSchemes";
import { SignatureV4MultiRegion } from "@aws-sdk/signature-v4-multi-region";
import { getSmithyContext, normalizeProvider } from "@smithy/core/client";
import { type EndpointParameterInstructions, resolveParams } from "@smithy/core/endpoints";
import type {
  EndpointV2,
  HandlerExecutionContext,
  HttpAuthOption,
  HttpAuthScheme,
  HttpAuthSchemeId,
  HttpAuthSchemeParameters,
  HttpAuthSchemeParametersProvider,
  HttpAuthSchemeProvider,
  Logger,
  Provider,
} from "@smithy/types";

import { EndpointParameters } from "../endpoint/EndpointParameters";
import { defaultEndpointResolver } from "../endpoint/endpointResolver";
import {
  PartnerCentralRevenueMeasurementClientConfig,
  PartnerCentralRevenueMeasurementClientResolvedConfig,
} from "../PartnerCentralRevenueMeasurementClient";

/**
 * @internal
 */
interface _PartnerCentralRevenueMeasurementHttpAuthSchemeParameters extends HttpAuthSchemeParameters {
  region?: string;
}

/**
 * @internal
 */
export interface PartnerCentralRevenueMeasurementHttpAuthSchemeParameters extends _PartnerCentralRevenueMeasurementHttpAuthSchemeParameters, EndpointParameters {
  region?: string;
}

/**
 * @internal
 */
export interface PartnerCentralRevenueMeasurementHttpAuthSchemeParametersProvider
  extends HttpAuthSchemeParametersProvider<
    PartnerCentralRevenueMeasurementClientResolvedConfig,
    HandlerExecutionContext,
    PartnerCentralRevenueMeasurementHttpAuthSchemeParameters,
    object
  > {}

/**
 * @internal
 */
interface EndpointRuleSetSmithyContext {
  commandInstance?: {
    constructor?: {
      getEndpointParameterInstructions(): EndpointParameterInstructions;
    };
  };
}
/**
 * @internal
 */
interface EndpointRuleSetHttpAuthSchemeParametersProvider<
  TConfig extends object,
  TContext extends HandlerExecutionContext,
  TParameters extends HttpAuthSchemeParameters & EndpointParameters,
  TInput extends object
> extends HttpAuthSchemeParametersProvider<TConfig, TContext, TParameters, TInput> {}
/**
 * @internal
 */
const createEndpointRuleSetHttpAuthSchemeParametersProvider =
  <
    TConfig extends object,
    TContext extends HandlerExecutionContext,
    THttpAuthSchemeParameters extends HttpAuthSchemeParameters,
    TEndpointParameters extends EndpointParameters,
    TParameters extends THttpAuthSchemeParameters & TEndpointParameters,
    TInput extends object
  >(
    defaultHttpAuthSchemeParametersProvider: HttpAuthSchemeParametersProvider<
      TConfig,
      TContext,
      THttpAuthSchemeParameters,
      TInput
    >
  ): EndpointRuleSetHttpAuthSchemeParametersProvider<
    TConfig,
    TContext,
    THttpAuthSchemeParameters & TEndpointParameters,
    TInput
  > =>
  async (config: TConfig, context: TContext, input: TInput): Promise<TParameters> => {
    if (!input) {
      throw new Error("Could not find `input` for `defaultEndpointRuleSetHttpAuthSchemeParametersProvider`");
    }
    const defaultParameters = await defaultHttpAuthSchemeParametersProvider(config, context, input);
    const instructionsFn = (getSmithyContext(context) as EndpointRuleSetSmithyContext)?.commandInstance?.constructor
      ?.getEndpointParameterInstructions;
    if (!instructionsFn) {
      throw new Error(`getEndpointParameterInstructions() is not defined on '${context.commandName!}'`);
    }
    const endpointParameters = await resolveParams(
      input as Record<string, unknown>,
      { getEndpointParameterInstructions: instructionsFn! },
      config as Record<string, unknown>,
      context
    );
    return Object.assign(defaultParameters, endpointParameters) as TParameters;
  };
/**
 * @internal
 */
const _defaultPartnerCentralRevenueMeasurementHttpAuthSchemeParametersProvider = async (
  config: PartnerCentralRevenueMeasurementClientResolvedConfig,
  context: HandlerExecutionContext,
  input: object
): Promise<_PartnerCentralRevenueMeasurementHttpAuthSchemeParameters> => {
  return {
    operation: getSmithyContext(context).operation as string,
    region: await normalizeProvider(config.region)() || (() => {
      throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
    })(),
  };
};
/**
 * @internal
 */
export const defaultPartnerCentralRevenueMeasurementHttpAuthSchemeParametersProvider: PartnerCentralRevenueMeasurementHttpAuthSchemeParametersProvider =
  createEndpointRuleSetHttpAuthSchemeParametersProvider(_defaultPartnerCentralRevenueMeasurementHttpAuthSchemeParametersProvider);

function createAwsAuthSigv4HttpAuthOption(authParameters: PartnerCentralRevenueMeasurementHttpAuthSchemeParameters): HttpAuthOption {
  return {
    schemeId: "aws.auth#sigv4",
    signingProperties: {
      name: "partnercentral",
      region: authParameters.region,
    },
    propertiesExtractor: (config: Partial<PartnerCentralRevenueMeasurementClientConfig>, context) => ({
      /**
       * @internal
       */
      signingProperties: {
        config,
        context,
      },
    }),
  };
}

function createAwsAuthSigv4aHttpAuthOption(authParameters: PartnerCentralRevenueMeasurementHttpAuthSchemeParameters): HttpAuthOption {
  return {
    schemeId: "aws.auth#sigv4a",
    signingProperties: {
      name: "partnercentral",
      region: authParameters.region,
    },
    propertiesExtractor: (config: Partial<PartnerCentralRevenueMeasurementClientConfig>, context) => ({
      /**
       * @internal
       */
      signingProperties: {
        config,
        context,
      },
    }),
  };
}

/**
 * @internal
 */
interface _PartnerCentralRevenueMeasurementHttpAuthSchemeProvider extends HttpAuthSchemeProvider<PartnerCentralRevenueMeasurementHttpAuthSchemeParameters> {}

/**
 * @internal
 */
export interface PartnerCentralRevenueMeasurementHttpAuthSchemeProvider extends HttpAuthSchemeProvider<PartnerCentralRevenueMeasurementHttpAuthSchemeParameters> {}

/**
 * @internal
 */
interface EndpointRuleSetHttpAuthSchemeProvider<
  EndpointParametersT extends EndpointParameters,
  HttpAuthSchemeParametersT extends HttpAuthSchemeParameters
> extends HttpAuthSchemeProvider<EndpointParametersT & HttpAuthSchemeParametersT> {}
/**
 * @internal
 */
interface DefaultEndpointResolver<EndpointParametersT extends EndpointParameters> {
  (params: EndpointParametersT, context?: { logger?: Logger }): EndpointV2;
}
/**
 * @internal
 */
const createEndpointRuleSetHttpAuthSchemeProvider = <
  EndpointParametersT extends EndpointParameters,
  HttpAuthSchemeParametersT extends HttpAuthSchemeParameters
>(
  defaultEndpointResolver: DefaultEndpointResolver<EndpointParametersT>,
  defaultHttpAuthSchemeResolver: HttpAuthSchemeProvider<HttpAuthSchemeParametersT>,
  createHttpAuthOptionFunctions: Record<
    HttpAuthSchemeId,
    (authParameters: EndpointParametersT & HttpAuthSchemeParametersT) => HttpAuthOption
  >
): EndpointRuleSetHttpAuthSchemeProvider<EndpointParametersT, HttpAuthSchemeParametersT> => {
  const endpointRuleSetHttpAuthSchemeProvider: EndpointRuleSetHttpAuthSchemeProvider<
    EndpointParametersT,
    HttpAuthSchemeParametersT
  > = (authParameters) => {
    const options = defaultHttpAuthSchemeResolver(authParameters);
    const endpoint: EndpointV2 = defaultEndpointResolver(authParameters);
    const authSchemes = endpoint.properties?.authSchemes;
    let preferred: HttpAuthOption[] = options;
    let endpointSigv4 = !authSchemes;
    let endpointSigv4a = false;
    if (authSchemes) {
      // We treat endpoint authschemes like a preference (lower priority than any client-configured authSchemePreference) because sigv4a is opt-in.
      preferred = [];
      for (const scheme of authSchemes) {
        const { name: resolvedName, properties = {}, ...rest } = scheme;
        const name = resolvedName.toLowerCase();
        if (resolvedName !== name) {
          console.warn(`HttpAuthScheme has been normalized with lowercasing: '${resolvedName}' to '${name}'`);
        }
        let schemeId;
        if (name === "sigv4a") {
          schemeId = "aws.auth#sigv4a";
          endpointSigv4a = true;
        } else if (name.startsWith("sigv4")) {
          schemeId = "aws.auth#sigv4";
          endpointSigv4 = true;
        } else {
          throw new Error(`Unknown HttpAuthScheme found in '@smithy.rules#endpointRuleSet': '${name}'`);
        }
        let option: HttpAuthOption | undefined;
        for (const o of options) {
          if (o.schemeId === schemeId) {
            option = o;
            break;
          }
        }
        if (!option) {
          // endpoints requesting sigv4a are allowed to grant the behavior like the sigv4a trait even in its absence, for backwards compatibility.
          if (schemeId !== "aws.auth#sigv4a") {
            continue;
          }
          const createOption = createHttpAuthOptionFunctions[schemeId];
          if (!createOption) {
            throw new Error(`Could not find HttpAuthOption create function for '${schemeId}'`);
          }
          option = createOption(authParameters);
          option.schemeId = schemeId;
        }
        option.signingProperties = { ...(option.signingProperties || {}), ...rest, ...properties };
        if (!preferred.includes(option)) {
          preferred.push(option);
        }
      }
      // An endpoint requesting sigv4a without sigv4, such as an S3 Multi-Region Access Point, rejects sigv4.
      const sigv4Rejected = endpointSigv4a && !endpointSigv4;
      for (const option of options) {
        if (!preferred.includes(option) && !(sigv4Rejected && option.schemeId === "aws.auth#sigv4")) {
          preferred.push(option);
        }
      }
    }
    // sigv4a -> sigv4 fallback.
    if (endpointSigv4 && SignatureV4MultiRegion.sigv4aDependency() === "none") {
      let sigv4aIndex = -1;
      let sigv4 = false;
      for (let i = 0; i < preferred.length; ++i) {
        const schemeId = preferred[i].schemeId;
        if (schemeId === "aws.auth#sigv4a") {
          sigv4aIndex = i;
        } else if (schemeId === "aws.auth#sigv4") {
          sigv4 = true;
        }
      }
      if (sigv4aIndex !== -1 && sigv4) {
        preferred.splice(sigv4aIndex, 1);
      }
    }
    return preferred;
  };

  return endpointRuleSetHttpAuthSchemeProvider;
};
/**
 * @internal
 */
const _defaultPartnerCentralRevenueMeasurementHttpAuthSchemeProvider: _PartnerCentralRevenueMeasurementHttpAuthSchemeProvider = (authParameters) => {
  const options: HttpAuthOption[] = [];
  switch (authParameters.operation) {
    default: {
      options.push(createAwsAuthSigv4aHttpAuthOption(authParameters));
      options.push(createAwsAuthSigv4HttpAuthOption(authParameters));
    }
  }
  return options;
};
/**
 * @internal
 */
export const defaultPartnerCentralRevenueMeasurementHttpAuthSchemeProvider: PartnerCentralRevenueMeasurementHttpAuthSchemeProvider = createEndpointRuleSetHttpAuthSchemeProvider(
  defaultEndpointResolver,
  _defaultPartnerCentralRevenueMeasurementHttpAuthSchemeProvider, {
    "aws.auth#sigv4": createAwsAuthSigv4HttpAuthOption,
    "aws.auth#sigv4a": createAwsAuthSigv4aHttpAuthOption,
  });

/**
 * @public
 */
export interface HttpAuthSchemeInputConfig extends AwsSdkSigV4AuthInputConfig, AwsSdkSigV4AAuthInputConfig {
  /**
   * A comma-separated list of case-sensitive auth scheme names.
   * An auth scheme name is a fully qualified auth scheme ID with the namespace prefix trimmed.
   * For example, the auth scheme with ID aws.auth#sigv4 is named sigv4.
   * @public
   */
  authSchemePreference?: string[] | Provider<string[]>;

  /**
   * Configuration of HttpAuthSchemes for a client which provides default identity providers and signers per auth scheme.
   * @internal
   */
  httpAuthSchemes?: HttpAuthScheme[];

  /**
   * Configuration of an HttpAuthSchemeProvider for a client which resolves which HttpAuthScheme to use.
   * @internal
   */
  httpAuthSchemeProvider?: PartnerCentralRevenueMeasurementHttpAuthSchemeProvider;
}

/**
 * @internal
 */
export interface HttpAuthSchemeResolvedConfig extends AwsSdkSigV4AuthResolvedConfig, AwsSdkSigV4AAuthResolvedConfig {
  /**
   * A comma-separated list of case-sensitive auth scheme names.
   * An auth scheme name is a fully qualified auth scheme ID with the namespace prefix trimmed.
   * For example, the auth scheme with ID aws.auth#sigv4 is named sigv4.
   * @public
   */
  readonly authSchemePreference: Provider<string[]>;

  /**
   * Configuration of HttpAuthSchemes for a client which provides default identity providers and signers per auth scheme.
   * @internal
   */
  readonly httpAuthSchemes: HttpAuthScheme[];

  /**
   * Configuration of an HttpAuthSchemeProvider for a client which resolves which HttpAuthScheme to use.
   * @internal
   */
  readonly httpAuthSchemeProvider: PartnerCentralRevenueMeasurementHttpAuthSchemeProvider;
}

/**
 * @internal
 */
export const resolveHttpAuthSchemeConfig = <T>(
  config: T & HttpAuthSchemeInputConfig & AwsSdkSigV4PreviouslyResolved & AwsSdkSigV4APreviouslyResolved
): T & HttpAuthSchemeResolvedConfig => {
  const config_0 = resolveAwsSdkSigV4Config(config);
  const config_1 = resolveAwsSdkSigV4AConfig(config_0);
  return Object.assign(config_1, {
    authSchemePreference: normalizeProvider(config.authSchemePreference ?? []),
  }) as T & HttpAuthSchemeResolvedConfig;
};
