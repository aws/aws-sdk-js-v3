import { describe, expect, test as it } from "vitest";

import type { AstShape } from "../ast/types";
import { defaultEndpointParameters } from "./defaultEndpointParameters";
import { getDefaultEndpointRuleSet } from "./defaultEndpointRuleSet";

describe("defaultEndpointParameters", () => {
  const services: Record<string, AstShape> = {
    "a non-AWS service": { type: "service" },
    "an AWS service with an endpoint prefix": {
      type: "service",
      traits: { "aws.api#service": { sdkId: "Example", endpointPrefix: "example" } },
    },
    "an AWS service with only an ARN namespace": {
      type: "service",
      traits: { "aws.api#service": { sdkId: "Example", arnNamespace: "example" } },
    },
    "an AWS service with no prefix": { type: "service", traits: { "aws.api#service": { sdkId: "Example" } } },
  };

  for (const [description, service] of Object.entries(services)) {
    it(`equals the parameters of the default rule set for ${description}`, () => {
      expect(defaultEndpointParameters(service)).toEqual(getDefaultEndpointRuleSet(service).parameters);
    });
  }
});
