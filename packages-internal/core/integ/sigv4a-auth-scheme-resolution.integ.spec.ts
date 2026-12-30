import "@aws-sdk/signature-v4a";
import "@aws-sdk/signature-v4-crt";

import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { requireRequestsFrom } from "@aws-sdk/aws-util-test/src";
import type { HttpRequestMatcher } from "@aws-sdk/aws-util-test/src/requests/test-http-handler";
import { CloudFrontKeyValueStoreClient, DescribeKeyValueStoreCommand } from "@aws-sdk/client-cloudfront-keyvaluestore";
import { EventBridgeClient, PutEventsCommand } from "@aws-sdk/client-eventbridge";
import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { AssumeRoleCommand, AssumeRoleWithWebIdentityCommand, STSClient } from "@aws-sdk/client-sts";
import { GetEstimatedCarbonEmissionsCommand, SustainabilityClient } from "@aws-sdk/client-sustainability";
import { createDynamicClient } from "@aws-sdk/dynamic-client";
import {
  STSClient as NestedSTSClient,
  AssumeRoleCommand as NestedAssumeRoleCommand,
} from "@aws-sdk/nested-clients/sts";
import { AwsSignatureV4MultiRegion, signatureV4CrtContainer } from "@aws-sdk/signature-v4-multi-region";
import { signatureV4aContainer } from "@smithy/signature-v4";
import { afterEach, beforeEach, describe, expect, test as it } from "vitest";

const credentials = {
  accessKeyId: "INTEG_TEST",
  secretAccessKey: "INTEG_TEST",
};

const absent = (value: unknown) => expect(value).toBeUndefined();

const sigv4 = (service: string, region: string): HttpRequestMatcher => ({
  headers: {
    authorization: new RegExp(`^AWS4-HMAC-SHA256 Credential=INTEG_TEST/\\d{8}/${region}/${service}/aws4_request,`),
    "x-amz-region-set": absent,
  },
});

const sigv4a = (service: string, regionSet: string): HttpRequestMatcher => ({
  headers: {
    authorization: new RegExp(`^AWS4-ECDSA-P256-SHA256 Credential=INTEG_TEST/\\d{8}/${service}/aws4_request,`),
    "x-amz-region-set": regionSet,
  },
});

const noAuth: HttpRequestMatcher = {
  headers: {
    authorization: absent,
    "x-amz-region-set": absent,
  },
};

const NO_SIGV4A = "Neither CRT nor JS SigV4a implementation is available.";

type Implementation = "none" | "js" | "crt";

/**
 * A service model idiosyncrasy and one operation that exercises it.
 */
interface Target {
  model: string;
  client: new (config: any) => any;
  command: new (input: any) => any;
  operation: string;
  input: Record<string, unknown>;
}

const sts = {
  model: "sts",
  client: STSClient,
  command: AssumeRoleCommand,
  operation: "AssumeRole",
  input: { RoleArn: "arn:aws:iam::123456789012:role/integ", RoleSessionName: "integ" },
} satisfies Target;

const stsWebIdentity = {
  ...sts,
  command: AssumeRoleWithWebIdentityCommand,
  operation: "AssumeRoleWithWebIdentity",
  input: { ...sts.input, WebIdentityToken: "integ" },
} satisfies Target;

const sustainability = {
  model: "sustainability",
  client: SustainabilityClient,
  command: GetEstimatedCarbonEmissionsCommand,
  operation: "GetEstimatedCarbonEmissions",
  input: { TimePeriod: { Start: new Date(0), End: new Date(1e9) } },
} satisfies Target;

const s3 = {
  model: "s3",
  client: S3Client,
  command: GetObjectCommand,
  operation: "GetObject",
  input: { Bucket: "amzn-s3-demo-bucket", Key: "integ" },
} satisfies Target;

const s3Mrap = {
  ...s3,
  input: { Bucket: "arn:aws:s3::123456789012:accesspoint/mfzwi23gnjvgw.mrap", Key: "integ" },
} satisfies Target;

const eventBridge = {
  model: "eventbridge",
  client: EventBridgeClient,
  command: PutEventsCommand,
  operation: "PutEvents",
  input: { Entries: [{ Source: "integ", DetailType: "integ", Detail: "{}" }] },
} satisfies Target;

const eventBridgeGlobal = {
  ...eventBridge,
  input: { ...eventBridge.input, EndpointId: "abcde.veo" },
} satisfies Target;

const cloudFrontKvs = {
  model: "cloudfront-keyvaluestore",
  client: CloudFrontKeyValueStoreClient,
  command: DescribeKeyValueStoreCommand,
  operation: "DescribeKeyValueStore",
  input: { KvsARN: "arn:aws:cloudfront::123456789012:key-value-store/a1b2c3d4-5678-90ab-cdef-EXAMPLE1" },
} satisfies Target;

/**
 * [description, target, client config, loaded SigV4a implementation, expected request or error message]
 */
type Case = [string, Target, Record<string, unknown>, Implementation, HttpRequestMatcher | string];

const rows: Case[] = [
  // Service auth trait [sigv4, sigv4a], operations with noAuth, endpoint authSchemes of sigv4 only.
  ["sigv4 is the first modeled scheme", sts, {}, "js", sigv4("sts", "us-west-2")],
  ["preference selects sigv4a", sts, { authSchemePreference: ["sigv4a"] }, "js", sigv4a("sts", "us-west-2")],
  ["preference selects sigv4a with CRT", sts, { authSchemePreference: ["sigv4a"] }, "crt", sigv4a("sts", "us-west-2")],
  [
    "CRT signs a configured region set",
    sts,
    { authSchemePreference: ["sigv4a"], sigv4aSigningRegionSet: ["us-west-2", "us-east-1"] },
    "crt",
    sigv4a("sts", "us-west-2,us-east-1"),
  ],
  [
    "preference for sigv4a falls back to sigv4",
    sts,
    { authSchemePreference: ["sigv4a"] },
    "none",
    sigv4("sts", "us-west-2"),
  ],
  ["global endpoint signing region applies to sigv4", sts, { region: "aws-global" }, "js", sigv4("sts", "us-east-1")],
  [
    "global endpoint signing region applies to the preferred sigv4a",
    sts,
    { region: "aws-global", authSchemePreference: ["sigv4a"] },
    "js",
    sigv4a("sts", "us-east-1"),
  ],
  [
    "global endpoint preference for sigv4a falls back to sigv4",
    sts,
    { region: "aws-global", authSchemePreference: ["sigv4a"] },
    "none",
    sigv4("sts", "us-east-1"),
  ],
  ["noAuth operation ignores a sigv4a preference", stsWebIdentity, { authSchemePreference: ["sigv4a"] }, "js", noAuth],
  ["noAuth operation at the global endpoint", stsWebIdentity, { region: "aws-global" }, "js", noAuth],

  // Service auth trait [sigv4a, sigv4], endpoint authSchemes of [sigv4a (*), sigv4 (signing region)].
  ["sigv4a is the first modeled scheme", sustainability, {}, "js", sigv4a("sustainability", "*")],
  ["sigv4a is the first modeled scheme with CRT", sustainability, {}, "crt", sigv4a("sustainability", "*")],
  [
    "sigv4a falls back to sigv4 with the endpoint sigv4 signing region",
    sustainability,
    {},
    "none",
    sigv4("sustainability", "us-east-1"),
  ],
  [
    "preference for sigv4 overrides the endpoint order",
    sustainability,
    { authSchemePreference: ["sigv4"] },
    "js",
    sigv4("sustainability", "us-east-1"),
  ],
  [
    "configured region set overrides the endpoint region set",
    sustainability,
    { sigv4aSigningRegionSet: ["us-west-2"] },
    "js",
    sigv4a("sustainability", "us-west-2"),
  ],

  // No sigv4a trait. Endpoint authSchemes of sigv4 only, or sigv4a only.
  ["regional endpoint has sigv4 only", s3, {}, "js", sigv4("s3", "us-west-2")],
  [
    "regional endpoint ignores a sigv4a preference",
    s3,
    { authSchemePreference: ["sigv4a"] },
    "js",
    sigv4("s3", "us-west-2"),
  ],
  ["endpoint requests sigv4a", s3Mrap, {}, "js", sigv4a("s3", "*")],
  ["endpoint requests sigv4a with CRT", s3Mrap, {}, "crt", sigv4a("s3", "*")],
  ["endpoint requesting only sigv4a does not fall back", s3Mrap, {}, "none", NO_SIGV4A],
  [
    "endpoint requesting only sigv4a ignores a sigv4 preference",
    s3Mrap,
    { authSchemePreference: ["sigv4"] },
    "js",
    sigv4a("s3", "*"),
  ],
  ["regional endpoint without authSchemes", eventBridge, {}, "js", sigv4("events", "us-west-2")],
  ["global endpoint requests sigv4a", eventBridgeGlobal, {}, "js", sigv4a("events", "*")],
  ["global endpoint requesting only sigv4a does not fall back", eventBridgeGlobal, {}, "none", NO_SIGV4A],
  [
    "global endpoint requesting only sigv4a ignores a sigv4 preference",
    eventBridgeGlobal,
    { authSchemePreference: ["sigv4"] },
    "js",
    sigv4a("events", "*"),
  ],
  ["endpoint requests sigv4a", cloudFrontKvs, {}, "js", sigv4a("cloudfront-keyvaluestore", "*")],
  ["endpoint requesting only sigv4a does not fall back", cloudFrontKvs, {}, "none", NO_SIGV4A],
];

const cases = rows.map(([description, target, config, implementation, expected]) => ({
  title: `${target.model} ${target.operation} ${JSON.stringify(config)} with ${implementation} SigV4a: ${description}`,
  target,
  config,
  implementation,
  expected,
}));

describe("sigv4a auth scheme resolution", () => {
  const region = "us-west-2";
  // Generated clients load the CommonJS distributions and the dynamic client loads the ES modules,
  // so each module format has its own copy of the SigV4a implementation containers.
  const require = createRequire(import.meta.url);
  require("@aws-sdk/signature-v4a");
  require("@aws-sdk/signature-v4-crt");
  const jsContainers = [signatureV4aContainer, require("@smithy/signature-v4").signatureV4aContainer];
  const crtContainers = [
    signatureV4CrtContainer,
    require("@aws-sdk/signature-v4-multi-region").signatureV4CrtContainer,
  ];
  const implementations = {
    js: jsContainers.map((container) => container.SignatureV4a),
    crt: crtContainers.map((container) => container.CrtSignerV4),
  };
  const configFiles: string[] = [];

  const load = (implementation: Implementation) => {
    jsContainers.forEach((container, i) => {
      container.SignatureV4a = implementation === "js" ? implementations.js[i] : null;
    });
    crtContainers.forEach((container, i) => {
      container.CrtSignerV4 = implementation === "crt" ? implementations.crt[i] : null;
    });
  };

  const configFile = (contents: string) => {
    const dir = mkdtempSync(join(tmpdir(), "sigv4a-integ-"));
    configFiles.push(dir);
    const path = join(dir, "config");
    writeFileSync(path, contents);
    return path;
  };

  const expectRequest = async (client: any, send: () => Promise<unknown>, expected: HttpRequestMatcher | string) => {
    if (typeof expected === "string") {
      requireRequestsFrom(client).toMatch({ hostname: () => expect.unreachable("request was sent") });
      await expect(send()).rejects.toThrow(expected);
    } else {
      requireRequestsFrom(client).toMatch(expected);
      await send();
    }
  };

  beforeEach(() => {
    delete process.env.AWS_AUTH_SCHEME_PREFERENCE;
    delete process.env.AWS_SIGV4A_SIGNING_REGION_SET;
    delete process.env.AWS_CONFIG_FILE;
  });

  afterEach(() => {
    load("js");
    delete process.env.AWS_AUTH_SCHEME_PREFERENCE;
    delete process.env.AWS_SIGV4A_SIGNING_REGION_SET;
    delete process.env.AWS_CONFIG_FILE;
    for (const dir of configFiles.splice(0)) {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  describe("generated clients", () => {
    it.each(cases)("$title", async ({ target, config, implementation, expected }) => {
      load(implementation);
      const client = new target.client({ region, credentials, ...config });
      await expectRequest(client, () => client.send(new target.command(target.input)), expected);
    });

    it.each([
      [{}, "js", sigv4("sts", "us-west-2")],
      [{ authSchemePreference: ["sigv4a"] }, "js", sigv4a("sts", "us-west-2")],
      [{ authSchemePreference: ["sigv4a"] }, "none", sigv4("sts", "us-west-2")],
    ] as [Record<string, unknown>, Implementation, HttpRequestMatcher][])(
      "nested STS client %j, implementation=%s",
      async (config, implementation, expected) => {
        load(implementation);
        const client = new NestedSTSClient({ region, credentials, ...config });
        await expectRequest(client, () => client.send(new NestedAssumeRoleCommand(sts.input)), expected);
      }
    );

    it("reads the preference and region set from the config file", async () => {
      process.env.AWS_CONFIG_FILE = configFile(
        "[default]\nauth_scheme_preference = sigv4a,sigv4\nsigv4a_signing_region_set = us-west-2,us-east-1\n"
      );
      const client = new STSClient({ region, credentials });
      await expectRequest(
        client,
        () => client.send(new AssumeRoleCommand(sts.input)),
        sigv4a("sts", "us-west-2,us-east-1")
      );
    });

    it("prefers the environment over the config file", async () => {
      process.env.AWS_CONFIG_FILE = configFile(
        "[default]\nauth_scheme_preference = sigv4\nsigv4a_signing_region_set = *\n"
      );
      process.env.AWS_AUTH_SCHEME_PREFERENCE = "sigv4a";
      process.env.AWS_SIGV4A_SIGNING_REGION_SET = "us-west-2";
      const client = new STSClient({ region, credentials });
      await expectRequest(client, () => client.send(new AssumeRoleCommand(sts.input)), sigv4a("sts", "us-west-2"));
    });

    it.each([
      [{}, sigv4("sts", "us-west-2")],
      [{ authSchemePreference: ["sigv4a"] }, sigv4a("sts", "us-west-2")],
      [
        { authSchemePreference: ["sigv4a"], sigv4aSigningRegionSet: ["us-west-2", "us-east-1"] },
        sigv4a("sts", "us-west-2,us-east-1"),
      ],
    ] as [Record<string, unknown>, HttpRequestMatcher][])(
      "signs with AwsSignatureV4MultiRegion as the signerConstructor: %j",
      async (config, expected) => {
        const client = new STSClient({ region, credentials, signerConstructor: AwsSignatureV4MultiRegion, ...config });
        await expectRequest(client, () => client.send(new AssumeRoleCommand(sts.input)), expected);
      }
    );
  });

  describe("dynamic clients", () => {
    const models = new Map<string, any>();
    const dynamic = (model: string) => {
      if (!models.has(model)) {
        const path = join(__dirname, "..", "..", "..", "codegen", "sdk-codegen", "aws-models", `${model}.json`);
        models.set(model, createDynamicClient(JSON.parse(readFileSync(path, "utf-8"))));
      }
      return models.get(model);
    };

    it.each(cases)("$title", async ({ target, config, implementation, expected }) => {
      load(implementation);
      const exports = dynamic(target.model);
      const client = new (exports.getClientClass())({ region, credentials, ...config });
      const Command = exports[`${target.operation}Command`];
      await expectRequest(client, () => client.send(new Command(target.input)), expected);
    });
  });
});
