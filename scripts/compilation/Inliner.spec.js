const assert = require("node:assert");
const path = require("node:path");
const fs = require("node:fs");

/**
 * Verify that the Inliner's Rollup output uses eager bindings
 * for external re-exports (externalLiveBindings: false).
 *
 * When externalLiveBindings is true (the default), Rollup emits:
 *   Object.defineProperty(exports, k, { enumerable: true, get: function () { return ext[k]; } });
 *
 * These lazy getters break Jest's auto-mocking because jest.mock()
 * snapshots exports at mock-creation time, before the getters resolve.
 *
 * With externalLiveBindings: false, Rollup emits:
 *   exports[k] = ext[k];
 *
 * which Jest can auto-mock correctly.
 *
 * See: https://github.com/aws/aws-sdk-js-v3/issues/7748
 */

// Test 1: Verify the Inliner source contains externalLiveBindings: false
const inlinerSource = fs.readFileSync(path.join(__dirname, "Inliner.js"), "utf-8");
assert.ok(
  inlinerSource.includes("externalLiveBindings: false"),
  "Inliner.js must set externalLiveBindings: false in Rollup outputOptions"
);

// Test 2: If a built client-dynamodb dist-cjs/index.js exists, verify no lazy getter re-exports
const dynamoIndexPath = path.join(__dirname, "..", "..", "clients", "client-dynamodb", "dist-cjs", "index.js");
if (fs.existsSync(dynamoIndexPath)) {
  const indexContents = fs.readFileSync(dynamoIndexPath, "utf-8");

  // Match the lazy getter pattern Rollup emits with externalLiveBindings: true
  const lazyGetterPattern = /Object\.defineProperty\(exports,\s*k,\s*\{[^}]*get:\s*function/g;
  const matches = indexContents.match(lazyGetterPattern);

  assert.strictEqual(
    matches,
    null,
    "dist-cjs/index.js must not contain lazy Object.defineProperty getter re-exports. " +
      "Found " +
      (matches?.length ?? 0) +
      " occurrences. " +
      "Ensure externalLiveBindings: false is set in Rollup outputOptions."
  );

  console.log("PASS: dist-cjs/index.js has no lazy getter re-exports.");
} else {
  console.log("SKIP: client-dynamodb dist-cjs/index.js not found (not built).");
}

console.log("PASS: Inliner.js has externalLiveBindings: false.");

// Test 3: package.json must be read at runtime, not inlined into dist-cjs.
// See: https://github.com/aws/aws-sdk-js-v3/issues/8542
(async () => {
  const Inliner = require("./Inliner");
  const fixture = "inliner-spec-fixture";
  const fixtureDir = path.join(__dirname, "..", "..", "private", fixture);
  fs.rmSync(fixtureDir, { recursive: true, force: true });
  fs.mkdirSync(path.join(fixtureDir, "dist-es", "customizations"), { recursive: true });
  const writePkg = (version) =>
    fs.writeFileSync(path.join(fixtureDir, "package.json"), JSON.stringify({ name: fixture, version }));
  try {
    writePkg("1.0.0");
    fs.writeFileSync(path.join(fixtureDir, "dist-es", "index.js"), `export { version } from "./customizations/ua";\n`);
    fs.writeFileSync(
      path.join(fixtureDir, "dist-es", "customizations", "ua.js"),
      `import packageInfo from "../../package.json";\nexport const version = packageInfo.version;\n`
    );

    await new Inliner(fixture).bundle();
    writePkg("1.0.1");

    // Inliner already required package.json, so read the bundle in a fresh process.
    const indexPath = path.join(fixtureDir, "dist-cjs", "index.js");
    const version = require("node:child_process")
      .execFileSync(process.execPath, ["-p", `require(${JSON.stringify(indexPath)}).version`], { encoding: "utf-8" })
      .trim();
    assert.strictEqual(version, "1.0.1", "dist-cjs/index.js must read the version from package.json at runtime");
    console.log("PASS: dist-cjs/index.js reads package.json at runtime.");
  } finally {
    fs.rmSync(fixtureDir, { recursive: true, force: true });
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
