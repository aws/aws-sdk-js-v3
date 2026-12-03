import { describe, expect, test as it } from "vitest";

import type { SmithyAst } from "../types";
import { compressSmithyAst } from "./compress";
import { decompressSmithyAst } from "./decompress";
import { stripSmithyAst } from "./strip";

const lossless = { dropTraits: [], dropEndpointRuleSetWithBdd: false };

const ast: SmithyAst = {
  smithy: "2.0",
  metadata: { suppressions: [] },
  shapes: {
    "com.amazonaws.s3#AbortRuleId": {
      type: "string",
    },
    "com.amazonaws.s3#AccelerateConfiguration": {
      type: "structure",
      members: {
        Status: {
          target: "com.amazonaws.s3#BucketAccelerateStatus",
          traits: {
            "smithy.api#documentation": "<p>Specifies the transfer acceleration status of the bucket.</p>",
          },
        },
      },
      traits: {
        "smithy.api#documentation": "<p>Configures the transfer acceleration state.</p>",
      },
    },
    "com.amazonaws.s3#BucketAccelerateStatus": {
      type: "string",
    },
    "com.amazonaws.s3#Size": {
      type: "integer",
      traits: {
        "smithy.api#range": { min: 0, max: 5 },
        "smithy.api#default": 0,
        "smithy.api#sensitive": {},
        "smithy.api#tags": ["a", "b", "a"],
        "smithy.api#nullable": null,
        "smithy.api#required": true,
      },
    },
  },
};

describe("compressSmithyAst", () => {
  it("round trips the AST through JSON", () => {
    const compact = JSON.parse(JSON.stringify(compressSmithyAst(ast, lossless)));
    expect(JSON.stringify(decompressSmithyAst(compact))).toEqual(JSON.stringify(ast));
  });

  it("writes a repeated value once and refers to it by number", () => {
    const [tokens, strings] = compressSmithyAst(ast, lossless).shapes;
    expect(strings.type).toEqual(["string", "structure", "integer"]);
    expect(tokens.type).toEqual([0, 0, 0]);
    // BucketAccelerateStatus is identical to AbortRuleId, the first shape.
    expect(tokens["@shape"]).toEqual([3, 3, 4, 3]);
    expect(strings["@shapeId"]).toContainEqual([18, "ccelerateConfiguration"]);
    expect(strings["@shapeId"].filter((s) => s === "com.amazonaws.s3#BucketAccelerateStatus")).toHaveLength(0);
  });

  it("drops the given traits and the traits objects they leave empty", () => {
    const decompressed = decompressSmithyAst(compressSmithyAst(ast, { dropTraits: ["smithy.api#documentation"] }));
    expect(decompressed.shapes["com.amazonaws.s3#AccelerateConfiguration"]).toEqual({
      type: "structure",
      members: {
        Status: { target: "com.amazonaws.s3#BucketAccelerateStatus" },
      },
    });
    expect(decompressed.shapes["com.amazonaws.s3#Size"]).toEqual(ast.shapes["com.amazonaws.s3#Size"]);
    expect(ast.shapes["com.amazonaws.s3#AccelerateConfiguration"].traits).toBeDefined();
  });

  it("strips documentation, examples, endpoint tests, and a rule set beside a BDD by default", () => {
    const service = (traits: Record<string, unknown>): SmithyAst => ({
      smithy: "2.0",
      shapes: { "a#S": { type: "service", traits } },
    });
    const traits = {
      "smithy.api#documentation": "docs",
      "smithy.api#examples": [],
      "smithy.rules#endpointTests": {},
      "smithy.rules#endpointRuleSet": {},
      "smithy.rules#endpointBdd": {},
      "aws.api#service": {},
    };
    expect(stripSmithyAst(service(traits)).shapes["a#S"].traits).toEqual({
      "smithy.rules#endpointBdd": {},
      "aws.api#service": {},
    });
    expect(stripSmithyAst(service({ "smithy.rules#endpointRuleSet": {} })).shapes["a#S"].traits).toEqual({
      "smithy.rules#endpointRuleSet": {},
    });
    expect(decompressSmithyAst(compressSmithyAst(service(traits)))).toEqual(stripSmithyAst(service(traits)));
  });

  it("decodes repeated subtrees to separate objects", () => {
    const shared = { type: "string" as const };
    const decompressed = decompressSmithyAst(
      compressSmithyAst({ smithy: "2.0", shapes: { a: shared, b: shared } }, lossless)
    );
    expect(decompressed.shapes.a).toEqual(decompressed.shapes.b);
    expect(decompressed.shapes.a).not.toBe(decompressed.shapes.b);
  });

  it("round trips keys that name Object.prototype members", () => {
    const tricky = JSON.parse(
      '{"smithy":"2.0","shapes":{"x":{"type":"string","traits":{"__proto__":{"constructor":1},"toString":[]}}}}'
    );
    const decompressed = decompressSmithyAst(JSON.parse(JSON.stringify(compressSmithyAst(tricky, lossless))));
    expect(JSON.stringify(decompressed)).toEqual(JSON.stringify(tricky));
    expect(Object.getPrototypeOf(decompressed.shapes.x.traits)).toBe(Object.prototype);
  });
});
