import "@aws-sdk/signature-v4a";

import { defaultProvider } from "@aws-sdk/credential-provider-node";
import type { STSClientConfig } from "@aws-sdk/nested-clients/sts";
import { AssumeRoleCommand, STSClient } from "@aws-sdk/nested-clients/sts";
import { afterEach, describe, expect, test as it } from "vitest";

describe("nested STS SigV4a signing region set", () => {
  const region = "us-west-2";

  // The nested client has no GetCallerIdentity. Being denied sts:AssumeRole on a role that does
  // not exist means STS accepted the signature.
  const assumeRole = new AssumeRoleCommand({
    RoleArn: "arn:aws:iam::123456789012:role/jsv3-e2e-sigv4a-region-set-nonexistent",
    RoleSessionName: "jsv3-e2e",
  });

  const sts = (config: Partial<STSClientConfig> = {}) => {
    const client = new STSClient({
      region,
      credentials: aws?.testCredentials ?? defaultProvider(),
      authSchemePreference: ["sigv4a"],
      maxAttempts: 1,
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

  it.each([
    ["the client region by default", {}, undefined, "us-west-2"],
    ["the configured set", { sigv4aSigningRegionSet: ["*"] }, undefined, "*"],
    ["the configured set", { sigv4aSigningRegionSet: ["us-west-2", "us-east-1"] }, undefined, "us-west-2,us-east-1"],
    ["the configured set", { sigv4aSigningRegionSet: ["us-west-*"] }, undefined, "us-west-*"],
    ["AWS_SIGV4A_SIGNING_REGION_SET", {}, "us-west-2,us-east-1", "us-west-2,us-east-1"],
    ["the configured set over the environment", { sigv4aSigningRegionSet: ["us-west-2"] }, "*", "us-west-2"],
  ] as [string, Partial<STSClientConfig>, string | undefined, string][])(
    "signs with %s: %j, env=%s",
    async (_, config, env, expectedRegionSet) => {
      if (env) {
        process.env.AWS_SIGV4A_SIGNING_REGION_SET = env;
      }
      const { client, sent } = sts(config);

      await expect(client.send(assumeRole)).rejects.toMatchObject({
        name: "AccessDenied",
        message: expect.stringContaining("is not authorized to perform: sts:AssumeRole"),
      });
      expect(sent.authorization).toMatch(/^AWS4-ECDSA-P256-SHA256 /);
      expect(sent.regionSet).toBe(expectedRegionSet);
      client.destroy();
    }
  );

  it("is rejected when the region set excludes the endpoint region", async () => {
    const { client, sent } = sts({ sigv4aSigningRegionSet: ["eu-west-1"] });

    await expect(client.send(assumeRole)).rejects.toMatchObject({ name: "InvalidClientTokenId" });
    expect(sent.regionSet).toBe("eu-west-1");
    client.destroy();
  });
});
