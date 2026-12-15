import { spawnSync } from "node:child_process";
import { statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Upper bounds for a minified browser bundle sending one Lambda ListFunctions,
 * excluding the model JSON.
 */
export const MAX_LAMBDA_CHUNKS = 20;
export const MAX_LAMBDA_BYTES = 300_000;

/**
 * @param bundleDir - a directory of ES module chunks with an `index.js` entry.
 *
 * @returns the bundle files that a Lambda ListFunctions loads, and their total size.
 */
export function traceLambdaListFunctions(bundleDir: string): { files: string[]; bytes: number } {
  // CAUTION: the bundle directory must also be ESM for Node.js to load its chunks.
  writeFileSync(join(bundleDir, "package.json"), `{ "type": "module" }\n`);

  const result = spawnSync(process.execPath, [join(__dirname, "..", "test", "bundle-trace", "runner.mjs")], {
    encoding: "utf8",
    env: {
      ...process.env,
      BUNDLE_URL: "file://" + bundleDir + "/",
      MODEL_PATH: join(__dirname, "..", "..", "..", "codegen", "sdk-codegen", "aws-models", "lambda.json"),
    },
    timeout: 60_000,
  });
  if (!result.stdout.includes("SENT")) {
    throw new Error(`Lambda ListFunctions through the bundle failed:\n${result.stdout}\n${result.stderr}`);
  }
  const files = result.stdout
    .split("\n")
    .filter((line) => line.startsWith("LOAD "))
    .map((line) => line.slice(5));
  return { files, bytes: files.reduce((sum, file) => sum + statSync(join(bundleDir, file)).size, 0) };
}
