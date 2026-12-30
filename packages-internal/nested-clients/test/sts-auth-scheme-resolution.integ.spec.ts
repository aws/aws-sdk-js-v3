import "@aws-sdk/signature-v4a";

import { requireRequestsFrom } from "@aws-sdk/aws-util-test/src";
import type { HttpRequestMatcher } from "@aws-sdk/aws-util-test/src/requests/test-http-handler";
import type { STSClientConfig } from "@aws-sdk/nested-clients/sts";
import { AssumeRoleCommand, AssumeRoleWithWebIdentityCommand, STSClient } from "@aws-sdk/nested-clients/sts";
import { signatureV4aContainer } from "@smithy/signature-v4";
import { afterEach, beforeEach, describe, expect, test as it } from "vitest";

const credentials = {
  accessKeyId: "INTEG_TEST",
  secretAccessKey: "INTEG_TEST",
};

const sigv4 = (region: string, hostname = `sts.${region}.amazonaws.com`): HttpRequestMatcher => ({
  hostname,
  headers: {
    authorization: new RegExp(`^AWS4-HMAC-SHA256 Credential=INTEG_TEST/\\d{8}/${region}/sts/aws4_request,`),
    "x-amz-region-set": (value) => expect(value).toBeUndefined(),
  },
});

const sigv4a = (regionSet: string, hostname: string): HttpRequestMatcher => ({
  hostname,
  headers: {
    authorization: /^AWS4-ECDSA-P256-SHA256 Credential=INTEG_TEST\/\d{8}\/sts\/aws4_request,/,
    "x-amz-region-set": regionSet,
  },
});

const noAuth = (hostname: string): HttpRequestMatcher => ({
  hostname,
  headers: {
    authorization: (value) => expect(value).toBeUndefined(),
    "x-amz-security-token": (value) => expect(value).toBeUndefined(),
  },
});

const assumeRoleInput = {
  RoleArn: "arn:aws:iam::123456789012:role/integ",
  RoleSessionName: "integ",
};

const webIdentityInput = { ...assumeRoleInput, WebIdentityToken: "integ" };

describe("nested STS auth scheme resolution", () => {
  const region = "us-west-2";
  const regional = `sts.${region}.amazonaws.com`;
  const global = "sts.amazonaws.com";
  const SignatureV4a = signatureV4aContainer.SignatureV4a;

  const sts = (config: Partial<STSClientConfig> = {}) => new STSClient({ region, credentials, ...config });

  beforeEach(() => {
    delete process.env.AWS_AUTH_SCHEME_PREFERENCE;
    delete process.env.AWS_SIGV4A_SIGNING_REGION_SET;
  });

  afterEach(() => {
    signatureV4aContainer.SignatureV4a = SignatureV4a;
    delete process.env.AWS_AUTH_SCHEME_PREFERENCE;
    delete process.env.AWS_SIGV4A_SIGNING_REGION_SET;
  });

  describe("model-based resolution", () => {
    it("resolves the first modeled scheme, sigv4", async () => {
      const client = sts();
      requireRequestsFrom(client).toMatch(sigv4(region));
      await client.send(new AssumeRoleCommand(assumeRoleInput));
    });

    it("resolves sigv4 when no sigv4a implementation is loaded", async () => {
      signatureV4aContainer.SignatureV4a = null;
      const client = sts();
      requireRequestsFrom(client).toMatch(sigv4(region));
      await client.send(new AssumeRoleCommand(assumeRoleInput));
    });

    it("resolves noauth for AssumeRoleWithWebIdentity", async () => {
      const client = sts();
      requireRequestsFrom(client).toMatch(noAuth(regional));
      await client.send(new AssumeRoleWithWebIdentityCommand(webIdentityInput));
    });
  });

  describe("manual auth scheme preference", () => {
    it.each([
      [["sigv4a"], sigv4a(region, regional)],
      [["sigv4a", "sigv4"], sigv4a(region, regional)],
      [["sigv4", "sigv4a"], sigv4(region)],
      [["sigv4"], sigv4(region)],
      [["sigv3"], sigv4(region)],
    ])("preference %j", async (authSchemePreference, matcher) => {
      const client = sts({ authSchemePreference });
      requireRequestsFrom(client).toMatch(matcher);
      await client.send(new AssumeRoleCommand(assumeRoleInput));
    });

    it("reads the preference from AWS_AUTH_SCHEME_PREFERENCE", async () => {
      process.env.AWS_AUTH_SCHEME_PREFERENCE = "sigv4a, sigv4";
      const client = sts();
      requireRequestsFrom(client).toMatch(sigv4a(region, regional));
      await client.send(new AssumeRoleCommand(assumeRoleInput));
    });

    it.each([
      [["sigv4a"], {}, sigv4(region)],
      [["sigv4a", "sigv4"], {}, sigv4(region)],
      [["sigv4a", "sigv4"], { region: "aws-global" }, sigv4("us-east-1", global)],
    ])(
      "falls back to sigv4 for preference %j with %j when no sigv4a implementation is loaded",
      async (authSchemePreference, config, matcher) => {
        signatureV4aContainer.SignatureV4a = null;
        const client = sts({ authSchemePreference, ...config });
        requireRequestsFrom(client).toMatch(matcher);
        await client.send(new AssumeRoleCommand(assumeRoleInput));
      }
    );

    it.each([[["sigv4a"]], [["sigv4", "sigv4a"]]])(
      "resolves noauth for AssumeRoleWithWebIdentity with preference %j",
      async (authSchemePreference) => {
        const client = sts({ authSchemePreference });
        requireRequestsFrom(client).toMatch(noAuth(regional));
        await client.send(new AssumeRoleWithWebIdentityCommand(webIdentityInput));
      }
    );
  });

  describe("endpoint authSchemes", () => {
    it.each([{ region: "aws-global" }, { useGlobalEndpoint: true }])(
      "applies the global endpoint signing region with %j",
      async (config) => {
        const client = sts(config);
        requireRequestsFrom(client).toMatch(sigv4("us-east-1", global));
        await client.send(new AssumeRoleCommand(assumeRoleInput));
      }
    );

    it.each([{ region: "aws-global" }, { useGlobalEndpoint: true }])(
      "keeps noauth for AssumeRoleWithWebIdentity with %j",
      async (config) => {
        const client = sts(config);
        requireRequestsFrom(client).toMatch(noAuth(global));
        await client.send(new AssumeRoleWithWebIdentityCommand(webIdentityInput));
      }
    );

    it("applies the global endpoint signing region to the preferred sigv4a scheme", async () => {
      const client = sts({ region: "aws-global", authSchemePreference: ["sigv4a"] });
      requireRequestsFrom(client).toMatch(sigv4a("us-east-1", global));
      await client.send(new AssumeRoleCommand(assumeRoleInput));
    });
  });
});
