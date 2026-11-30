import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { describe, expect, test as it } from "vitest";

import { compressSmithyAst } from "./compress";
import { decompressSmithyAst } from "./decompress";
import { stripSmithyAst } from "./strip";

const modelsPath = join(__dirname, "..", "..", "..", "..", "..", "codegen", "sdk-codegen", "aws-models");

describe("compressSmithyAst on the AWS models", () => {
  for (const file of readdirSync(modelsPath).filter((name) => name.endsWith(".json"))) {
    it(`round trips ${file}`, () => {
      const json = readFileSync(join(modelsPath, file), "utf-8");
      const lossless = { dropTraits: [], dropEndpointRuleSetWithBdd: false };
      const compactJson = JSON.stringify(compressSmithyAst(JSON.parse(json), lossless));
      expect(decompressSmithyAst(JSON.parse(compactJson))).toEqual(JSON.parse(json));

      const strippedJson = JSON.stringify(stripSmithyAst(JSON.parse(json)));
      const strippedCompactJson = JSON.stringify(compressSmithyAst(JSON.parse(json)));
      expect(JSON.stringify(decompressSmithyAst(JSON.parse(strippedCompactJson)))).toEqual(strippedJson);

      const baseline = { raw: Buffer.byteLength(strippedJson), gzip: gzipSync(strippedJson).length };
      const size = (text: string) => {
        const raw = Buffer.byteLength(text);
        const gzip = gzipSync(text).length;
        const percent = (n: number, of: number) => ((100 * n) / of).toFixed(1).padStart(5) + "%";
        return `${kb(raw)} (${percent(raw, baseline.raw)})  gzip ${kb(gzip)} (${percent(gzip, baseline.gzip)})`;
      };
      console.log(
        [file.padEnd(48), "stripped json " + size(strippedJson), "stripped compact " + size(strippedCompactJson)].join(
          "  "
        )
      );
    });
  }
});

/**
 * @internal
 */
function kb(bytes: number): string {
  return (bytes / 1024).toFixed(0).padStart(5) + " KB";
}
