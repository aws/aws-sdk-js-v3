import type { RuleSetObject } from "@smithy/types";

import type { AstShape } from "../ast/types";

// CAUTION: these repeat the parameters in defaultEndpointRuleSet.ts, which is a
// separate chunk that cannot import from the entry chunk without a chunk cycle.
// defaultEndpointParameters.spec.ts checks that the two stay equal.

/**
 * Parameters of the basic (non-AWS) default endpoint rule set.
 *
 * @internal
 */
export const DEFAULT_ENDPOINT_PARAMETERS = {
  Endpoint: {
    type: "string",
    builtIn: "SDK::Endpoint",
    documentation: "Endpoint used for making requests. Should be formatted as a URI.",
  },
} as RuleSetObject["parameters"];

/**
 * Parameters of the default regional AWS endpoint rule set.
 *
 * @internal
 */
export const DEFAULT_AWS_ENDPOINT_PARAMETERS = {
  Region: {
    builtIn: "AWS::Region",
    required: false,
    documentation: "The AWS Region. This is a default regional AWS endpointRuleSet.",
    type: "String",
  },
  UseDualStack: {
    builtIn: "AWS::UseDualStack",
    required: true,
    default: false,
    documentation: "Whether to use dual-stack.",
    type: "Boolean",
  },
  UseFIPS: {
    builtIn: "AWS::UseFIPS",
    required: true,
    default: false,
    documentation: "Whether to use FIPS-compliant regional endpoint.",
    type: "Boolean",
  },
  Endpoint: {
    builtIn: "SDK::Endpoint",
    required: false,
    documentation: "Override the endpoint.",
    type: "String",
  },
} as RuleSetObject["parameters"];

/**
 * @returns the endpoint prefix of an AWS service, or undefined for a service
 *   that uses the basic default rule set.
 *
 * @internal
 */
export function defaultEndpointPrefix(service: AstShape | undefined): string | undefined {
  const awsService = service?.traits?.["aws.api#service"] as
    | { endpointPrefix?: string; arnNamespace?: string }
    | undefined;
  // ServiceTrait.getEndpointPrefix() falls back to arnNamespace when
  // endpointPrefix is omitted.
  return awsService?.endpointPrefix ?? awsService?.arnNamespace;
}

/**
 * @returns the parameters of the default rule set used for a service without
 *   an endpoint trait.
 *
 * @internal
 */
export function defaultEndpointParameters(service: AstShape | undefined): RuleSetObject["parameters"] {
  return defaultEndpointPrefix(service) ? DEFAULT_AWS_ENDPOINT_PARAMETERS : DEFAULT_ENDPOINT_PARAMETERS;
}
