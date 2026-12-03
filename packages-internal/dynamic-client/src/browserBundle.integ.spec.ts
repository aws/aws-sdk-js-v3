import json from "@rollup/plugin-json";
import { nodeResolve } from "@rollup/plugin-node-resolve";
import { existsSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { transform } from "esbuild";
import { rollup, type OutputChunk, type Plugin } from "rollup";
import { describe, expect, test as it } from "vitest";

import { MAX_LAMBDA_BYTES, MAX_LAMBDA_CHUNKS, traceLambdaListFunctions } from "./bundleTrace.fixture";

const packageRoot = join(__dirname, "..");
const outputPath = join(packageRoot, "test", "bundler");
const entry = join(packageRoot, "dist-es", "index.js");

/**
 * Unminified bytes below which rollup merges a chunk into another, when that
 * does not change which modules an import executes.
 */
const MIN_CHUNK_SIZE = 10_000;

/**
 * Packages that only the Node.js platform module imports.
 */
const NODE_ONLY_PACKAGES = [
  "@aws-sdk/credential-provider-node",
  "@aws-sdk/eventstream-handler-node",
  "@aws-sdk/body-checksum-node",
  "@smithy/node-http-handler",
];

/**
 * CommonJS-only dependencies. The repository has no rollup CommonJS plugin, so
 * these stay external and are listed in the report.
 */
const COMMONJS_PACKAGES = ["mnemonist"];

/**
 * @returns the package name of a resolved module path.
 */
function packageOf(id: string): string {
  const node = /node_modules\/((?:@[^/]+\/)?[^/]+)\//.exec(id);
  if (node) {
    return node[1];
  }
  const internal = /packages-internal\/([^/]+)\//.exec(id);
  return internal ? "@aws-sdk/" + internal[1] : id;
}

/**
 * Minifies chunks with esbuild, without compression.
 */
const minify: Plugin = {
  name: "minify",
  async renderChunk(code) {
    const result = await transform(code, { minify: true, format: "esm", target: "es2022" });
    return { code: result.code, map: null };
  },
};

/**
 * Identifies a chunk across the unminified and minified outputs, whose file
 * hashes differ.
 */
function moduleSetKey(chunk: OutputChunk): string {
  return Object.keys(chunk.modules).sort().join("\n");
}

describe("browser bundle", () => {
  it("builds with code splitting and without Node.js-only packages", async () => {
    expect(existsSync(entry), "build dist-es before running this test").toBe(true);
    for (const name of ["dist", "dist-min", "chunks.txt"]) {
      rmSync(join(outputPath, name), { recursive: true, force: true });
    }

    const nodeBuiltins = new Set<string>();
    const commonJs = new Set<string>();
    const bundle = await rollup({
      input: entry,
      plugins: [nodeResolve({ browser: true, exportConditions: ["browser"], preferBuiltins: false }), json()],
      external: (id) => {
        if (id.startsWith("node:")) {
          nodeBuiltins.add(id);
          return true;
        }
        const commonJsPackage = COMMONJS_PACKAGES.find((name) => id === name || id.startsWith(name + "/"));
        if (commonJsPackage) {
          commonJs.add(id);
          return true;
        }
        return false;
      },
      onwarn: () => {},
    });
    const { output } = await bundle.write({
      dir: join(outputPath, "dist"),
      format: "es",
      chunkFileNames: "[name]-[hash].js",
      experimentalMinChunkSize: MIN_CHUNK_SIZE,
    });
    const { output: minifiedOutput } = await bundle.write({
      dir: join(outputPath, "dist-min"),
      format: "es",
      chunkFileNames: "[name]-[hash].js",
      experimentalMinChunkSize: MIN_CHUNK_SIZE,
      plugins: [minify],
    });
    await bundle.close();

    const chunks = output.filter((item): item is OutputChunk => item.type === "chunk");
    const minifiedBytes = new Map(
      minifiedOutput
        .filter((item): item is OutputChunk => item.type === "chunk")
        .map((chunk) => [moduleSetKey(chunk), chunk.code.length])
    );
    const minified = (chunk: OutputChunk) => minifiedBytes.get(moduleSetKey(chunk)) ?? 0;
    const bundled = new Set(chunks.flatMap((chunk) => Object.keys(chunk.modules).map(packageOf)));

    const byName = new Map(chunks.map((chunk) => [chunk.fileName, chunk]));
    const initial = new Set<string>();
    const visit = (fileName: string) => {
      if (!initial.has(fileName)) {
        initial.add(fileName);
        byName.get(fileName)?.imports.forEach(visit);
      }
    };
    chunks.filter((chunk) => chunk.isEntry).forEach((chunk) => visit(chunk.fileName));
    const sum = (list: OutputChunk[], size: (chunk: OutputChunk) => number) =>
      list.reduce((total, chunk) => total + size(chunk), 0);
    const initialChunks = [...initial].map((fileName) => byName.get(fileName)!);

    const trace = traceLambdaListFunctions(join(outputPath, "dist-min"));

    let report = `minimum chunk size: ${MIN_CHUNK_SIZE} bytes\n`;
    report += `${chunks.length} chunks, ${sum(chunks, (c) => c.code.length)} bytes, `;
    report += `${sum(chunks, minified)} bytes minified\n`;
    report += `loaded with the entry (static imports): ${initialChunks.length} chunks, `;
    report += `${sum(initialChunks, (c) => c.code.length)} bytes, ${sum(initialChunks, minified)} bytes minified\n`;
    report += `loaded by a Lambda ListFunctions: ${trace.files.length} chunks, ${trace.bytes} bytes minified\n\n`;
    for (const chunk of [...chunks].sort((a, b) => b.code.length - a.code.length)) {
      const packages = [...new Set(Object.keys(chunk.modules).map(packageOf))].sort();
      const kind = chunk.isEntry ? "entry" : chunk.isDynamicEntry ? "dynamic" : "shared";
      report += `${chunk.fileName} (${kind}, ${chunk.code.length} bytes, ${minified(chunk)} bytes minified)\n`;
      report += packages.map((name) => `  ${name}\n`).join("");
    }
    if (commonJs.size > 0) {
      report += `\nExternal CommonJS modules: ${[...commonJs].sort().join(", ")}\n`;
    }
    if (nodeBuiltins.size > 0) {
      report += `\nNode.js builtins imported: ${[...nodeBuiltins].sort().join(", ")}\n`;
    }
    writeFileSync(join(outputPath, "chunks.txt"), report, "utf-8");

    expect(chunks.length).toBeGreaterThan(1);
    expect(NODE_ONLY_PACKAGES.filter((name) => bundled.has(name))).toEqual([]);
    expect(trace.files.length).toBeLessThanOrEqual(MAX_LAMBDA_CHUNKS);
    expect(trace.bytes).toBeLessThanOrEqual(MAX_LAMBDA_BYTES);
  }, 300_000);
});
