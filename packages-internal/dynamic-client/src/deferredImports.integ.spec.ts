import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { describe, expect, test as it } from "vitest";

const root = join(__dirname, "..", "..", "..");
const modelsPath = join(root, "codegen", "sdk-codegen", "aws-models");
const distCjs = join(__dirname, "..", "dist-cjs", "index.js");

// CAUTION: this test requires the CJS build, so that `require.cache` records
// each deferred import. The cjs transpiler turns `await import()` into `require()`.
const nodeRequire = createRequire(__filename);

/**
 * Maps a `require.cache` path to its package and submodule, or to a chunk of
 * this package's build.
 */
function moduleKey(file: string): string {
  let m = /node_modules\/((?:@[^/]+\/)?[^/]+)\/dist-cjs\/(?:submodules\/([^/]+)\/)?/.exec(file);
  if (m) {
    return m[1] + (m[2] ? "/" + m[2] : "");
  }
  m = /packages-internal\/([^/]+)\/dist-cjs\/(?:submodules\/([^/]+)\/)?([^/]*)/.exec(file);
  if (m) {
    return m[1] === "dynamic-client"
      ? "dynamic-client:" + m[3].replace(/-[\w-]{8}\.js$|\.js$/, "")
      : "@aws-sdk/" + m[1] + (m[2] ? "/" + m[2] : "");
  }
  m = /node_modules\/((?:@[^/]+\/)?[^/]+)\//.exec(file);
  return m ? m[1] : file;
}

function loadedModules(): Set<string> {
  return new Set(Object.keys(nodeRequire.cache).map(moduleKey));
}

/**
 * Models in order of increasing customization, with the modules that sending a
 * command of each imports for the first time.
 */
const steps: { model: string; command: string; input?: Record<string, unknown>; imports: string[] }[] = [
  {
    model: "acm",
    command: "ListCertificatesCommand",
    imports: [
      "@aws-sdk/core/client",
      "@aws-sdk/core/httpAuthSchemes",
      "@aws-sdk/core/protocols",
      "@aws-sdk/credential-provider-node",
      "@smithy/core/checksum",
      "@smithy/core/retry",
      "@smithy/node-http-handler",
      "@smithy/typecheck",
      "dynamic-client:baseline",
    ],
  },
  { model: "sts", command: "GetCallerIdentityCommand", imports: ["@aws-sdk/signature-v4-multi-region"] },
  {
    model: "dynamodb",
    command: "ListTablesCommand",
    imports: ["@aws-sdk/core/account-id-endpoint", "@aws-sdk/middleware-endpoint-discovery"],
  },
  { model: "sqs", command: "ListQueuesCommand", imports: ["@aws-sdk/middleware-sdk-sqs"] },
  { model: "cloudwatch", command: "ListMetricsCommand", imports: ["@smithy/middleware-compression"] },
  { model: "route-53", command: "ListHostedZonesCommand", imports: ["@aws-sdk/middleware-sdk-route53"] },
  {
    model: "glacier",
    command: "ListVaultsCommand",
    imports: ["@aws-sdk/middleware-sdk-glacier", "@aws-sdk/body-checksum-node"],
  },
  {
    model: "s3",
    command: "ListBucketsCommand",
    imports: [
      "@aws-sdk/middleware-sdk-s3/s3",
      "@aws-sdk/checksums/flexible-checksums",
      "@smithy/core/event-streams",
      "dynamic-client:s3",
    ],
  },
  {
    model: "s3-control",
    command: "ListAccessPointsCommand",
    input: { AccountId: "123456789012" },
    imports: [
      "@aws-sdk/middleware-sdk-s3/s3-control",
      "@smithy/middleware-apply-body-checksum",
      "dynamic-client:s3-control",
    ],
  },
  {
    model: "transcribe-streaming",
    command: "StartStreamTranscriptionCommand",
    input: {
      LanguageCode: "en-US",
      MediaEncoding: "pcm",
      MediaSampleRateHertz: 16000,
      AudioStream: (async function* () {})(),
    },
    imports: [
      "@aws-sdk/middleware-eventstream",
      "@aws-sdk/eventstream-handler-node",
      "@aws-sdk/middleware-websocket",
      "@aws-sdk/middleware-sdk-transcribe-streaming",
    ],
  },
];

const requestHandler = {
  handle: async () => ({ response: { statusCode: 200, headers: {}, body: new Uint8Array() } }),
  destroy() {},
};

describe("deferred imports", () => {
  it("imports customizations only when a command of a client that needs them is sent", async () => {
    expect(existsSync(distCjs), "build dist-cjs before running this test").toBe(true);
    const { createDynamicClient } = nodeRequire(distCjs);
    const deferred = steps.flatMap((step) => step.imports);

    const atEntry = loadedModules();
    expect(
      deferred.filter((key) => atEntry.has(key)),
      "imported by the package entry"
    ).toEqual([]);

    for (let i = 0; i < steps.length; ++i) {
      const { model, command, input = {}, imports } = steps[i];
      const later = steps.slice(i + 1).flatMap((step) => step.imports);

      const exports = createDynamicClient(JSON.parse(readFileSync(join(modelsPath, model + ".json"), "utf8")));
      const Client = exports[Object.keys(exports).find((key) => key.endsWith("Client"))!];
      const client = new Client({
        region: "us-west-2",
        credentials: { accessKeyId: "AKID", secretAccessKey: "SECRET" },
        requestHandler,
      });
      const beforeSend = loadedModules();
      expect(
        imports.filter((key) => beforeSend.has(key)),
        `${model}: imported before send`
      ).toEqual([]);

      await client.send(new exports[command](input)).catch(() => {});

      const afterSend = loadedModules();
      expect(
        imports.filter((key) => !afterSend.has(key)),
        `${model}: not imported by send`
      ).toEqual([]);
      expect(
        later.filter((key) => afterSend.has(key)),
        `${model}: imported for a later client`
      ).toEqual([]);
    }
  });

  it("imports the paginator and waiter chunks on first use, and the JMESPath interpreter only for a projected path", async () => {
    const { createDynamicClient } = nodeRequire(distCjs);
    const load = (model: string) => {
      const exports = createDynamicClient(JSON.parse(readFileSync(join(modelsPath, model + ".json"), "utf8")));
      return exports.getClientClass();
    };
    const config = {
      region: "us-west-2",
      credentials: { accessKeyId: "AKID", secretAccessKey: "SECRET" },
      requestHandler,
    };
    const chunks = ["dynamic-client:createPaginator", "dynamic-client:waitUntil", "dynamic-client:jmespath"];
    const loaded = () => chunks.filter((key) => loadedModules().has(key));

    const S3 = load("s3");
    const s3 = new S3(config);
    expect(loaded()).toEqual([]);

    for await (const _ of s3.paginateListBuckets({}, {})) {
      break;
    }
    expect(loaded()).toEqual(["dynamic-client:createPaginator"]);

    await s3.waitUntilBucketExists({ Bucket: "bucket" }, { maxWaitTime: 10 });
    expect(loaded(), "S3 BucketExists has no path matcher").toEqual([
      "dynamic-client:createPaginator",
      "dynamic-client:waitUntil",
    ]);

    const EC2 = load("ec2");
    const ec2 = new EC2(config);
    await ec2.waitUntilInstanceRunning({}, { maxWaitTime: 2, minDelay: 1 }).catch(() => {});
    expect(loaded(), "EC2 InstanceRunning has a projected path").toEqual(chunks);
  }, 20_000);
});
