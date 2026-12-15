import type { ModelQueries } from "../customizations/ModelQueries";

/**
 * @internal
 */
export const SIGV4 = "aws.auth#sigv4";

/**
 * @internal
 */
export const SIGV4A = "aws.auth#sigv4a";

/**
 * @internal
 */
export const BEARER = "smithy.api#httpBearerAuth";

/**
 * @internal
 */
export const NO_AUTH = "smithy.api#noAuth";

/**
 * `AwsTraitsUtils.ENDPOINT_RULESET_HTTP_AUTH_SCHEME_SERVICES`: services that use
 * sigv4a and endpoint rule set auth schemes without declaring the sigv4a trait.
 *
 * @internal
 */
const ENDPOINT_RULESET_HTTP_AUTH_SCHEME_SERVICES = [
  "com.amazonaws.s3#AmazonS3",
  "com.amazonaws.eventbridge#AWSEvents",
  "com.amazonaws.cloudfrontkeyvaluestore#CloudFrontKeyValueStore",
  "com.amazonaws.sesv2#SimpleEmailService_v2",
];

/**
 * Auth scheme traits the dynamic client can sign with, in shape ID order.
 *
 * @internal
 */
const SUPPORTED_SCHEMES = [SIGV4, SIGV4A, BEARER];

/**
 * The auth schemes a service uses, from its auth traits.
 *
 * @internal
 */
export interface AuthSchemeSelection {
  /**
   * Scheme IDs by operation name, in priority order.
   */
  operations: Record<string, string[]>;
  /**
   * Scheme IDs used by at least one operation.
   */
  used: string[];
  /**
   * Signing names from the `aws.auth#sigv4` and `aws.auth#sigv4a` traits.
   */
  signingNames: Record<string, string>;
  /**
   * Whether endpoint rule set `authSchemes` properties select the auth option,
   * mirroring `AwsSdkCustomizeEndpointRuleSetHttpAuthSchemeProvider`.
   */
  endpointRuleSetAuth: boolean;
}

/**
 * Mirrors `ServiceIndex.getEffectiveAuthSchemes` in NO_AUTH_AWARE mode: the
 * service `smithy.api#auth` order, or the service auth traits sorted by shape
 * ID; an operation `smithy.api#auth` overrides it, and `smithy.api#optionalAuth`
 * appends noAuth.
 *
 * @internal
 */
export function selectAuthSchemes(model: ModelQueries): AuthSchemeSelection {
  const serviceTraits = model.serviceTraits;
  const serviceSchemes = supported(
    (serviceTraits["smithy.api#auth"] as string[] | undefined) ??
      SUPPORTED_SCHEMES.filter((scheme) => scheme in serviceTraits)
  );

  // AwsTraitsUtils.isSigV4AsymmetricService
  const sigV4Asymmetric =
    ENDPOINT_RULESET_HTTP_AUTH_SCHEME_SERVICES.includes(model.index.getServiceId()) || serviceSchemes.includes(SIGV4A);

  const operations: Record<string, string[]> = {};
  const used = new Set<string>();
  for (const operation of model.operations) {
    const declared = operation.traits["smithy.api#auth"] as string[] | undefined;
    const schemes = declared ? supported(declared) : [...serviceSchemes];
    if ("smithy.api#optionalAuth" in operation.traits || schemes.length === 0) {
      schemes.push(NO_AUTH);
    }
    // AwsSdkCustomizeEndpointRuleSetHttpAuthSchemeProvider appends sigv4a to the
    // effective schemes of each operation.
    if (sigV4Asymmetric && !schemes.includes(SIGV4A)) {
      schemes.push(SIGV4A);
    }
    operations[operation.name] = schemes;
    schemes.forEach((scheme) => used.add(scheme));
  }

  const signingNames: Record<string, string> = {};
  for (const scheme of [SIGV4, SIGV4A]) {
    const trait = serviceTraits[scheme] as { name?: string } | undefined;
    if (trait?.name) {
      signingNames[scheme] = trait.name;
    }
  }

  if (sigV4Asymmetric && signingNames[SIGV4] && !signingNames[SIGV4A]) {
    signingNames[SIGV4A] = signingNames[SIGV4];
  }

  return { operations, used: [...used], signingNames, endpointRuleSetAuth: sigV4Asymmetric };
}

/**
 * @internal
 */
function supported(schemes: string[]): string[] {
  return schemes.filter((scheme) => SUPPORTED_SCHEMES.includes(scheme));
}
