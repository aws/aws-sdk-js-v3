import "@aws-sdk/signature-v4a";

import type { STSClientConfig } from "@aws-sdk/client-sts";
import { STS } from "@aws-sdk/client-sts";
import { afterEach, describe, expect, test as it } from "vitest";

// The canary runs against the latest published packages.
describe.skipIf(process.env.AWS_SDK_TEST_CANARY)("STS SigV4a signing region set", () => {
  const region = "us-west-2";

  const sts = (config: Partial<STSClientConfig> = {}) => {
    const client = new STS({
      region,
      credentials: aws?.testCredentials,
      authSchemePreference: ["sigv4a"],
      ...config,
    });
    const sent: { authorization?: string; regionSet?: string } = {};
    client.middlewareStack.add(
      (next) => async (args: any) => {
        sent.authorization = args.request.headers.authorization;
        sent.regionSet = args.request.headers["x-amz-region-set"];
        return next(args);
      },
      { step: "deserialize" }
    );
    return { client, sent };
  };

  afterEach(() => {
    delete process.env.AWS_SIGV4A_SIGNING_REGION_SET;
  });

  // Browser runtimes do not read the environment, and this file also runs in the cross-platform e2e suite.
  const environment: [string, Partial<STSClientConfig>, string | undefined, string][] =
    typeof window === "undefined"
      ? [
          ["AWS_SIGV4A_SIGNING_REGION_SET", {}, "*", "*"],
          ["AWS_SIGV4A_SIGNING_REGION_SET", {}, "us-west-2,us-east-1", "us-west-2,us-east-1"],
        ]
      : [];

  it.each([
    ["the client region by default", {}, undefined, "us-west-2"],
    ["the configured set", { sigv4aSigningRegionSet: ["*"] }, undefined, "*"],
    ["the configured set", { sigv4aSigningRegionSet: ["us-west-2", "us-east-1"] }, undefined, "us-west-2,us-east-1"],
    ["the configured set", { sigv4aSigningRegionSet: ["us-west-*"] }, undefined, "us-west-*"],
    ...environment,
    ["the configured set over the environment", { sigv4aSigningRegionSet: ["us-west-2"] }, "*", "us-west-2"],
  ] as [string, Partial<STSClientConfig>, string | undefined, string][])(
    "signs with %s: %j, env=%s",
    async (_, config, env, expectedRegionSet) => {
      if (env) {
        process.env.AWS_SIGV4A_SIGNING_REGION_SET = env;
      }
      const { client, sent } = sts(config);
      const result = await client.getCallerIdentity({});

      expect(result.$metadata.httpStatusCode).toBe(200);
      expect(sent.authorization).toMatch(/^AWS4-ECDSA-P256-SHA256 /);
      expect(sent.regionSet).toBe(expectedRegionSet);
      client.destroy();
    }
  );

  it("is rejected when the region set excludes the endpoint region", async () => {
    const { client, sent } = sts({ sigv4aSigningRegionSet: ["eu-west-1"] });

    await expect(client.getCallerIdentity({})).rejects.toMatchObject({
      $metadata: { httpStatusCode: 403 },
    });
    expect(sent.authorization).toMatch(/^AWS4-ECDSA-P256-SHA256 /);
    expect(sent.regionSet).toBe("eu-west-1");
    client.destroy();
  });
});
