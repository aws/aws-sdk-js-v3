import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test as it } from "vitest";

import { ModelIndex } from "../ast/ModelIndex";
import { selectAuthSchemes } from "../auth/authSchemeSelection";
import { getPagination } from "../pagination/buildPaginators";
import { getWaiters } from "../waiters/buildWaiters";
import { commonEndpointParams, operationEndpointParams } from "../endpoint/endpointParameters";
import { ModelQueries } from "./ModelQueries";
import { selectCustomizations } from "./registry";

const root = join(__dirname, "..", "..", "..", "..");
const modelsPath = join(root, "codegen", "sdk-codegen", "aws-models");
const clientsPath = join(root, "clients");

/**
 * Generated function names for each customization id, for comparison with the
 * generated client source.
 */
const CLIENT_RESOLVERS: Record<string, string[]> = {
  accountIdEndpointMode: ["resolveAccountIdEndpointModeConfig"],
  flexibleChecksums: ["resolveFlexibleChecksumsConfig"],
  eventStreamSerde: ["resolveEventStreamSerdeConfig"],
  sqs: ["resolveQueueUrlConfig"],
  s3Control: ["resolveS3ControlConfig"],
  eventStream: ["resolveEventStreamConfig"],
  webSocket: ["resolveWebSocketConfig"],
  compression: ["resolveCompressionConfig"],
  endpointDiscovery: ["resolveEndpointDiscoveryConfig"],
  s3: ["resolveS3Config"],
};

const CLIENT_PLUGINS: Record<string, string[]> = {
  omitRetryHeaders: ["getOmitRetryHeadersPlugin"],
  sqs: ["getQueueUrlPlugin"],
  s3Control: ["getHostPrefixDeduplicationPlugin"],
  apiGateway: ["getAcceptHeaderPlugin"],
  glacier: ["getGlacierPlugin"],
  s3: [
    "getValidateBucketNamePlugin",
    "getAddExpectContinuePlugin",
    "getRegionRedirectMiddlewarePlugin",
    "getS3ExpressPlugin",
    "getS3ExpressHttpSigningPlugin",
  ],
};

const OPERATION_PLUGINS: Record<string, (args: any) => string[]> = {
  eventStream: () => ["getEventStreamPlugin"],
  webSocket: () => ["getWebSocketPlugin"],
  transcribeStreaming: () => ["getTranscribeStreamingPlugin"],
  flexibleChecksums: () => ["getFlexibleChecksumsPlugin"],
  s3: (args: string[]) =>
    args.map(
      (name) =>
        ({
          checkContentLengthHeader: "getCheckContentLengthHeaderPlugin",
          throw200Exceptions: "getThrow200ExceptionsPlugin",
          ssec: "getSsecPlugin",
          locationConstraint: "getLocationConstraintPlugin",
          s3Expires: "getS3ExpiresMiddlewarePlugin",
        })[name]!
    ),
  route53: (args: string[]) =>
    args.map((name) =>
      name === "changeResourceRecordSets" ? "getChangeResourceRecordSetsPlugin" : "getIdNormalizerPlugin"
    ),
  sqs: (args) => [
    (
      {
        send: "getSendMessagePlugin",
        sendBatch: "getSendMessageBatchPlugin",
        receive: "getReceiveMessagePlugin",
      } as any
    )[args],
  ],
  longPoll: () => ["getLongPollPlugin"],
  s3Control: (args) => [args === "processArnables" ? "getProcessArnablesPlugin" : "getRedirectFromPostIdPlugin"],
  checksumRequired: () => ["getApplyMd5BodyChecksumPlugin"],
  compression: () => ["getCompressionPlugin"],
  endpointDiscovery: () => ["getEndpointDiscoveryPlugin"],
  rdsCrossRegion: () => ["getCrossRegionPresignedUrlPlugin"],
  ec2CopySnapshot: () => ["getCopySnapshotPresignedUrlPlugin"],
  machineLearning: () => ["getPredictEndpointPlugin"],
};

const BASELINE_RESOLVERS = new Set([
  "__getRuntimeConfig",
  "resolveClientEndpointParameters",
  "resolveUserAgentConfig",
  "resolveRetryConfig",
  "resolveRegionConfig",
  "resolveHostHeaderConfig",
  "resolveEndpointConfig",
  "resolveHttpAuthSchemeConfig",
  "resolveRuntimeExtensions",
]);

const BASELINE_PLUGINS = new Set([
  "getSchemaSerdePlugin",
  "getUserAgentPlugin",
  "getRetryPlugin",
  "getContentLengthPlugin",
  "getHostHeaderPlugin",
  "getLoggerPlugin",
  "getRecursionDetectionPlugin",
  "getHttpAuthSchemeEndpointRuleSetPlugin",
  "getHttpSigningPlugin",
]);

interface GeneratedClient {
  resolvers: string[];
  plugins: string[];
  operations: Record<string, { plugins: string[]; args: Record<string, unknown>; endpointParams: string }>;
  commonParams: string;
  authSchemeIds: string[];
  authCases: Record<string, string[]>;
}

function readGenerated(clientDir: string): GeneratedClient {
  const src = join(clientDir, "src");
  const clientFile = readdirSync(src).find(
    (file) => file.endsWith("Client.ts") && readFileSync(join(src, file), "utf8").includes("extends __Client")
  )!;
  const client = readFileSync(join(src, clientFile), "utf8");
  const constructorBody = client.slice(client.indexOf("\n  constructor("), client.indexOf("\n  destroy()"));
  const resolvers = [...constructorBody.matchAll(/const _config_\d+ = (\w+)\(/g)].map((m) => m[1]);
  const plugins = [...constructorBody.matchAll(/this\.middlewareStack\.use\(\s*(\w+)\(/g)].map((m) => m[1]);

  const builder = readFileSync(join(src, "commandBuilder.ts"), "utf8");
  const mw: Record<string, { plugins: string[]; args: Record<string, unknown> }> = {};
  for (const m of builder.matchAll(
    /export const (_mw\d+) = \(Command: any, cs: any, config: any, o: any\) => \[([\s\S]*?)\n\];/g
  )) {
    const pluginCalls = [...m[2].matchAll(/(get\w+Plugin)\(config(?:, (\{[\s\S]*?\n  \}))?\)/g)];
    mw[m[1]] = {
      plugins: pluginCalls.map((call) => call[1]),
      args: Object.fromEntries(pluginCalls.filter((call) => call[2]).map((call) => [call[1], normalizeArgs(call[2])])),
    };
  }
  const ep: Record<string, string> = {};
  for (const m of builder.matchAll(/export const (_ep\d+): EndpointParameterInstructions = \{([\s\S]*?)\};/g)) {
    ep[m[1]] = normalizeInstructions(m[2]);
  }

  const operations: GeneratedClient["operations"] = {};
  for (const file of readdirSync(join(src, "commands"))) {
    const command = readFileSync(join(src, "commands", file), "utf8");
    const m = /export class (\w+)Command extends command<[^>]*>\(\s*(_ep\d+),\s*(_mw\d+),/.exec(command);
    if (m) {
      operations[m[1]] = { ...mw[m[3]], endpointParams: ep[m[2]] };
    }
  }

  const endpointParameters = readFileSync(join(src, "endpoint", "EndpointParameters.ts"), "utf8");
  const commonParams = /export const commonParams = \{([\s\S]*?)\n\}/.exec(endpointParameters)![1];

  const auth = readFileSync(join(src, "auth", "httpAuthSchemeProvider.ts"), "utf8");
  const defaultCase = /default: \{([\s\S]*?)\n    \}/.exec(auth)?.[1] ?? "";
  const authSchemeIds = [...defaultCase.matchAll(/create(\w+)HttpAuthOption/g)].map((m) => m[1]);
  const authCases: Record<string, string[]> = {};
  for (const m of auth.matchAll(/case "(\w+)": \{([\s\S]*?)break;/g)) {
    authCases[m[1]] = [...m[2].matchAll(/create(\w+)HttpAuthOption/g)].map((option) => option[1]);
  }

  return {
    resolvers,
    plugins,
    operations,
    commonParams: normalizeInstructions(commonParams),
    authSchemeIds,
    authCases,
  };
}

function readGeneratedPaginators(clientDir: string): Record<string, string> {
  const directory = join(clientDir, "src", "pagination");
  const paginators: Record<string, string> = {};
  if (!existsSync(directory)) {
    return paginators;
  }
  for (const file of readdirSync(directory).filter((name) => name.endsWith("Paginator.ts"))) {
    const m = /\(\w+Client, (\w+)Command, ([^)]*)\);/.exec(readFileSync(join(directory, file), "utf8"));
    if (m) {
      paginators[m[1]] = m[2].replace(/"/g, "");
    }
  }
  return paginators;
}

function readGeneratedWaiters(clientDir: string): Record<string, string> {
  const directory = join(clientDir, "src", "waiters");
  const waiters: Record<string, string> = {};
  if (!existsSync(directory)) {
    return waiters;
  }
  for (const file of readdirSync(directory).filter((name) => name.startsWith("waitFor"))) {
    const source = readFileSync(join(directory, file), "utf8");
    const operation = /client\.send\(new (\w+)Command\(input\)\)/.exec(source)![1];
    const defaults = /serviceDefaults = \{ minDelay: (\d+), maxDelay: (\d+) \}/.exec(source)!;
    waiters[file.slice("waitFor".length, -".ts".length)] = `${operation}:${defaults[1]}:${defaults[2]}`;
  }
  return waiters;
}

function normalizeArgs(text: string): Record<string, unknown> {
  const json = text
    .replace(/(\w+):/g, '"$1":')
    .replace(/""(\w+)"":/g, '"$1":')
    .replace(/,(\s*[}\]])/g, "$1")
    .replace(/\bcs\b/g, '"cs"')
    .replace(/\bo\b/g, '"o"');
  return JSON.parse(json);
}

function normalizeInstructions(text: string): string {
  return [...text.matchAll(/(\w+): \{ type: "(\w+)", (?:name: "(\w+)"|value: ([^}]*?)|get: [^\n]*) \}/g)]
    .map((m) => `${m[1]}:${m[2]}:${m[3] ?? m[4]?.trim() ?? "get"}`)
    .sort()
    .join(",");
}

function instructionsKey(instructions: Record<string, any>): string {
  return Object.entries(instructions)
    .map(([key, value]) => {
      const detail =
        value.type === "operationContextParams"
          ? "get"
          : value.type === "staticContextParams"
            ? Array.isArray(value.value)
              ? `[${value.value.map((v: string) => "`" + v + "`").join(", ")}]`
              : typeof value.value === "string"
                ? "`" + value.value + "`"
                : String(value.value)
            : value.name;
      return `${key}:${value.type}:${detail}`;
    })
    .sort()
    .join(",");
}

const AUTH_OPTION_NAMES: Record<string, string> = {
  "aws.auth#sigv4": "AwsAuthSigv4",
  "aws.auth#sigv4a": "AwsAuthSigv4a",
  "smithy.api#httpBearerAuth": "SmithyApiHttpBearerAuth",
  "smithy.api#noAuth": "SmithyApiNoAuth",
};

const clientDirs = readdirSync(clientsPath)
  .filter((dir) => dir.startsWith("client-"))
  .map((dir) => join(clientsPath, dir));

const modelByClient = new Map<string, string>();
for (const file of readdirSync(modelsPath)) {
  const dir = join(clientsPath, "client-" + file.replace(/\.json$/, ""));
  if (existsSync(dir)) {
    modelByClient.set(dir, join(modelsPath, file));
  }
}

describe("customization selection parity with generated clients", () => {
  const cases = clientDirs.filter((dir) => modelByClient.has(dir));

  it("covers the generated clients", () => {
    expect(cases.length).toBeGreaterThan(400);
  });

  it.each(cases.map((dir) => [dir.slice(clientsPath.length + 8), dir]))("%s", (_, dir) => {
    const generated = readGenerated(dir);
    const model = new ModelQueries(new ModelIndex(JSON.parse(readFileSync(modelByClient.get(dir)!, "utf8"))));
    const selected = selectCustomizations(model, {
      protocol: { shapeId: "", load: async () => undefined as any },
      protocolSettings: { defaultNamespace: "" },
      typecheck: {},
    });
    const clientIds = selected.load.filter(({ client }) => client).map(({ definition }) => definition.id);

    expect(
      clientIds.flatMap((id) => CLIENT_RESOLVERS[id] ?? []),
      "client resolvers"
    ).toEqual(generated.resolvers.filter((name) => !BASELINE_RESOLVERS.has(name)));
    expect(
      clientIds.flatMap((id) => CLIENT_PLUGINS[id] ?? []),
      "client plugins"
    ).toEqual(generated.plugins.filter((name) => !BASELINE_PLUGINS.has(name)));
    expect(instructionsKey(commonEndpointParams(model)), "commonParams").toBe(generated.commonParams);

    const auth = selectAuthSchemes(model);
    for (const operation of model.operations) {
      const expected = generated.operations[operation.name];
      expect(expected, operation.name).toBeDefined();
      const entries = selected.operations[operation.name];
      expect(
        entries.flatMap(({ id, args }) => OPERATION_PLUGINS[id](args)),
        `${operation.name} plugins`
      ).toEqual(expected.plugins);
      for (const { id, args } of entries) {
        const name = OPERATION_PLUGINS[id](args)[0];
        if (expected.args[name]) {
          const actual = id === "endpointDiscovery" ? { clientStack: "cs", options: "o", ...(args as object) } : args;
          expect(actual, `${operation.name} ${name} args`).toEqual(expected.args[name]);
        }
      }
      expect(instructionsKey(operationEndpointParams(model, operation)), `${operation.name} endpoint params`).toBe(
        expected.endpointParams
      );
    }

    const paginators: Record<string, string> = {};
    for (const operation of model.operations) {
      const pagination = getPagination(model, operation);
      if (pagination) {
        const { inputToken, outputToken, pageSizeMember, items } = pagination;
        paginators[operation.name] = [inputToken, outputToken, pageSizeMember, ...(items ? [items] : [])].join(", ");
      }
    }
    expect(paginators, "paginators").toEqual(
      Object.fromEntries(
        Object.entries(readGeneratedPaginators(dir)).map(([operation, args]) => [
          operation,
          args.replace(/", "/g, ", "),
        ])
      )
    );

    const waiters: Record<string, string> = {};
    for (const { name, operation, definition } of getWaiters(model)) {
      waiters[name] = `${operation}:${definition.minDelay ?? 2}:${definition.maxDelay ?? 120}`;
    }
    expect(waiters, "waiters").toEqual(readGeneratedWaiters(dir));

    if (generated.authSchemeIds.length > 0) {
      for (const operation of model.operations) {
        expect(
          auth.operations[operation.name].map((id) => AUTH_OPTION_NAMES[id]),
          `${operation.name} auth`
        ).toEqual(generated.authCases[operation.name] ?? generated.authSchemeIds);
      }
    }
  });
});
