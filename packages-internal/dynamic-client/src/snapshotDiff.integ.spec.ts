import { setup } from "@aws-sdk/snapshot-testing";
import { SnapshotRunner } from "@smithy/snapshot-testing";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, test as it, vi } from "vitest";

import { ModelIndex } from "./ast/ModelIndex";
import { selectAuthSchemes } from "./auth/authSchemeSelection";
import { createDynamicClient } from "./createDynamicClient";
import { ModelQueries } from "./customizations/ModelQueries";
import { selectCustomizations } from "./customizations/registry";

const root = join(__dirname, "..", "..", "..");
const modelsPath = join(root, "codegen", "sdk-codegen", "aws-models");
const outputPath = join(__dirname, "..", "test", "snapshot");

/**
 * Clients compared with their generated counterparts: those that generate HTTP
 * snapshots (`generateSnapshotTests` in codegen/sdk-codegen/build.gradle.kts,
 * found by their committed snapshot folder), and clients with customizations
 * that no other listed client exercises.
 */
const clients = [
  ...readdirSync(join(root, "clients"))
    .filter((dir) => existsSync(join(root, "clients", dir, "test", "snapshots")))
    .map((dir) => dir.slice("client-".length)),
  "glacier",
  "api-gateway",
].sort();

/**
 * Customizations, by id and scope, that no snapshot client needs to exercise.
 */
const UNCOVERED_CUSTOMIZATIONS = new Set([
  "endpointDiscovery:operation", // timestream
  "machineLearning:operation",
  "transcribeStreaming:operation",
  "omitRetryHeaders:client", // connectparticipant and others
]);

vi.setSystemTime(new Date(946702799999));

// The generated clients read the app ID from the environment in Node.js, and the
// dynamic client does not.
delete process.env.AWS_SDK_UA_APP_ID;

type Exports = Record<string, any>;

/**
 * Collects the `SnapshotRunner` inputs from a client package's exports.
 */
function runnerInputs(exports: Exports, operationNames: string[], errorNames: string[]) {
  const schemas = new Map<any, any>();
  for (const name of operationNames) {
    const Command = exports[name + "Command"];
    // The runner names snapshots after the command class.
    schemas.set(exports[name + "$"], { [name + "Command"]: class extends Command {} }[name + "Command"]);
  }
  return { schemas, errors: errorNames.map((name) => exports[name + "$"]) };
}

describe("snapshot client coverage", () => {
  it("exercises each registry customization and auth scheme", () => {
    const covered = new Set<string>();
    const schemes = new Set<string>();
    let known: string[] = [];
    for (const name of clients) {
      const model = new ModelQueries(
        new ModelIndex(JSON.parse(readFileSync(join(modelsPath, name + ".json"), "utf8")))
      );
      const selected = selectCustomizations(model, {
        protocol: { shapeId: "", load: async () => undefined as any },
        protocolSettings: { defaultNamespace: "" },
        typecheck: {},
      });
      for (const { definition, client } of selected.load) {
        if (client) {
          covered.add(definition.id + ":client");
        }
      }
      for (const entries of Object.values(selected.operations)) {
        entries.forEach(({ id }) => covered.add(id + ":operation"));
      }
      selectAuthSchemes(model).used.forEach((scheme) => schemes.add(scheme));
      known = selected.scopes;
    }
    expect(known.filter((scope) => !covered.has(scope) && !UNCOVERED_CUSTOMIZATIONS.has(scope))).toEqual([]);
    expect([...schemes].sort()).toEqual([
      "aws.auth#sigv4",
      "aws.auth#sigv4a",
      "smithy.api#httpBearerAuth",
      "smithy.api#noAuth",
    ]);
  });
});

describe("HTTP message snapshot diff against generated clients", () => {
  beforeAll(() => {
    setup();
  });

  for (const name of clients) {
    describe(name, () => {
      const dir = (folder: string) => join(outputPath, folder, name);
      const state: {
        static?: Exports;
        dynamic?: Exports;
        operations: string[];
        errors: string[];
        committedDiffs: Record<string, string>;
      } = {
        operations: [],
        errors: [],
        committedDiffs: {},
      };

      beforeAll(async () => {
        state.static = await import(join(root, "clients", "client-" + name, "src", "index.ts"));
        // Runtime typechecking is off because the generated clients have none,
        // and the runner's inputs omit required members of list elements.
        state.dynamic = createDynamicClient(JSON.parse(readFileSync(join(modelsPath, name + ".json"), "utf8")), {
          typecheck: { input: false, output: false },
        });
        state.operations = Object.keys(state.static!)
          .filter((key) => key.endsWith("Command") && state.dynamic![key] && state.static![key.slice(0, -7) + "$"])
          .map((key) => key.slice(0, -7));
        state.errors = Object.keys(state.static!)
          .filter((key) => key.endsWith("$") && state.static![key]?.[0] === -3 && state.dynamic![key])
          .map((key) => key.slice(0, -1));
        const clientName = Object.keys(state.dynamic!).find((key) => key.endsWith("Client"))!;
        // Later clients of this class resolve their config in the constructor,
        // which the runner reads before sending.
        await new state.dynamic![clientName]({ region: "us-east-1" }).loadDependencies();
        state.committedDiffs = readFiles(dir("diff"));
        for (const folder of ["static", "dynamic", "diff", "diff-static-error"]) {
          rmSync(dir(folder), { recursive: true, force: true });
        }
        mkdirSync(join(outputPath, "static"), { recursive: true });
        mkdirSync(join(outputPath, "dynamic"), { recursive: true });
      });

      for (const variant of ["static", "dynamic"] as const) {
        it(`writes ${variant} snapshots`, async () => {
          const exports = state[variant]!;
          const clientName = Object.keys(state.dynamic!).find((key) => key.endsWith("Client"))!;
          await new SnapshotRunner({
            snapshotDirPath: dir(variant),
            Client: exports[clientName],
            mode: "write",
            ...runnerInputs(exports, state.operations, state.errors),
          }).run();
        }, 120_000);
      }

      it("writes diffs", () => {
        for (const [file, diff, staticThrows] of diffDirectories(dir("static"), dir("dynamic"))) {
          // The generated clients do not commit snapshots of cases where the
          // generated client throws, so these diffs go to a gitignored folder.
          const folder = staticThrows ? "diff-static-error" : "diff";
          const target = join(dir(folder), file.replace(/\.txt$/, ".diff"));
          mkdirSync(join(target, ".."), { recursive: true });
          writeFileSync(target, diff, "utf-8");
        }
        expect(listFiles(dir("static")).length).toBeGreaterThan(0);
        // Fails when a run produces diffs that differ from the committed ones,
        // such as a new gap between the clients. Commit the rewritten diffs to accept them.
        expect(readFiles(dir("diff"))).toEqual(state.committedDiffs);
      });
    });
  }
});

/**
 * @returns unified diffs of the files that differ, by path relative to the
 *   directories, and whether the static snapshot records a thrown error.
 */
function diffDirectories(a: string, b: string): [string, string, boolean][] {
  const files = new Set([...listFiles(a), ...listFiles(b)]);
  const diffs: [string, string, boolean][] = [];
  for (const file of [...files].sort()) {
    const left = readSnapshot(join(a, file));
    const right = readSnapshot(join(b, file));
    if (left !== right) {
      diffs.push([
        file,
        unifiedDiff(`static/${file}`, `dynamic/${file}`, left, right),
        left.includes("[CommandError]"),
      ]);
    }
  }
  return diffs;
}

/**
 * Reads a snapshot without stack trace frames, which differ by the middleware
 * each client installs.
 */
function readSnapshot(path: string): string {
  if (!existsSync(path)) {
    return "";
  }
  return readFileSync(path, "utf-8")
    .split("\n")
    .filter((line) => !/^\s+at /.test(line))
    .join("\n");
}

/**
 * @returns the contents of the files under a directory, by relative path.
 */
function readFiles(dir: string): Record<string, string> {
  return Object.fromEntries(listFiles(dir).map((file) => [file, readFileSync(join(dir, file), "utf-8")]));
}

function listFiles(dir: string, prefix = ""): string[] {
  if (!existsSync(dir)) {
    return [];
  }
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? listFiles(join(dir, entry.name), prefix + entry.name + "/") : [prefix + entry.name]
  );
}

/**
 * A line-based unified diff with 3 lines of context.
 */
function unifiedDiff(leftName: string, rightName: string, left: string, right: string): string {
  const a = left.split("\n");
  const b = right.split("\n");
  const lcs: number[][] = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; --i) {
    for (let j = b.length - 1; j >= 0; --j) {
      lcs[i][j] = a[i] === b[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }
  const ops: [" " | "-" | "+", string, number, number][] = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      ops.push([" ", a[i], i++, j++]);
    } else if (j < b.length && (i === a.length || lcs[i][j + 1] >= lcs[i + 1][j])) {
      ops.push(["+", b[j], i, j++]);
    } else {
      ops.push(["-", a[i], i++, j]);
    }
  }

  let out = `--- ${leftName}\n+++ ${rightName}\n`;
  const context = 3;
  let k = 0;
  while (k < ops.length) {
    if (ops[k][0] === " ") {
      ++k;
      continue;
    }
    const start = Math.max(0, k - context);
    let end = k;
    while (end < ops.length) {
      if (ops[end][0] !== " ") {
        ++end;
        continue;
      }
      let run = 0;
      while (end + run < ops.length && ops[end + run][0] === " ") {
        ++run;
      }
      if (end + run === ops.length || run > context * 2) {
        end = Math.min(ops.length, end + context);
        break;
      }
      end += run;
    }
    const hunk = ops.slice(start, end);
    const leftCount = hunk.filter(([op]) => op !== "+").length;
    const rightCount = hunk.filter(([op]) => op !== "-").length;
    out += `@@ -${hunk[0][2] + 1},${leftCount} +${hunk[0][3] + 1},${rightCount} @@\n`;
    out += hunk.map(([op, line]) => op + line).join("\n") + "\n";
    k = end;
  }
  return out;
}
