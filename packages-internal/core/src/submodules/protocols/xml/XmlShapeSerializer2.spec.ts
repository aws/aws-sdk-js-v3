import { NormalizedSchema } from "@smithy/core/schema";
import { NumericValue } from "@smithy/core/serde";
import type { StaticStructureSchema } from "@smithy/types";
import { describe, expect, test as it } from "vitest";

import { nestingWidget, unionStruct, unionStructControl, widget } from "../test-schema.spec";
import { attributes, nested, s3List, union } from "./xml-test-schema.spec";
import type { XmlSettings } from "./XmlCodec";
import { XmlShapeSerializer } from "./XmlShapeSerializer";
import { XmlShapeSerializer2 } from "./XmlShapeSerializer2";
import { XmlShapeSerializer2 as BrowserXmlShapeSerializer2 } from "./XmlShapeSerializer2.browser";

const settings = {
  xmlNamespace: "namespace",
  serviceNamespace: "namespace",
  timestampFormat: { default: 5, useTrait: true },
} satisfies XmlSettings;
const serdeContext = {
  base64Encoder: (input: Uint8Array) => Buffer.from(input).toString("base64"),
} as any;

const v1 = new XmlShapeSerializer(settings);
v1.setSerdeContext(serdeContext);

const decode = (bytes: unknown) => new TextDecoder().decode(bytes as Uint8Array);

const namespaced = [
  3,
  "",
  "Namespaced",
  { xmlNamespace: ["", "urn:root"] },
  ["a", "b", "c", "list", "map"],
  [
    [0, { xmlNamespace: ["x", "urn:member"] }],
    [[3, "", "Inner", { xmlNamespace: ["", "urn:root"] }, ["v"], [[0, { xmlNamespace: ["", "urn:root"] }]]], 0],
    [[3, "", "Inner2", { xmlNamespace: ["", "urn:inner"] }, ["v"], [[0, { xmlNamespace: ["", "urn:inner"] }]]], 0],
    [[1, "", "L", { xmlNamespace: ["", "urn:list"] }, 0], 0],
    [[2, "", "M", { xmlNamespace: ["", "urn:map"] }, [0, { xmlNamespace: ["k", "urn:key"] }], 0], 0],
  ],
] satisfies StaticStructureSchema;

const payloadStruct = [
  3,
  "ns",
  "DeleteRequest",
  0,
  ["Delete"],
  [
    [
      [
        3,
        "ns",
        "Delete",
        0,
        ["Objects", "Quiet"],
        [
          [
            [1, "ns", "ObjectIdentifierList", 0, [3, "ns", "ObjectIdentifier", 0, ["Key", "VersionId"], [0, 0]]],
            { xmlFlattened: 1, xmlName: "Object" },
          ],
          2,
        ],
      ],
      { httpPayload: 1, xmlName: "Delete" },
    ],
  ],
] satisfies StaticStructureSchema;
const payloadMember = NormalizedSchema.of(payloadStruct).getMemberSchema("Delete");

const cases: Array<[string, any, any]> = [
  [
    "widget",
    widget,
    {
      timestamp: new Date(0),
      bigint: 10000000000000000000000054321n,
      bigdecimal: new NumericValue("0.10000000000000000000000054321", "bigDecimal"),
      blob: new Uint8Array([0, 0, 0, 1]),
      scalar: 5,
    },
  ],
  ["empty struct", widget, {}],
  ["lists", widget, { list: ["a", "b&c", "<d>"], sparseList: ["a", undefined, "b"] }],
  ["empty list", widget, { list: [] }],
  ["maps", widget, { map: { a: "1", b: "2" }, sparseMap: { a: "1", b: undefined } }],
  ["empty map", widget, { map: {} }],
  ["numbers", nestingWidget, { number: -5 }],
  ["number zero", nestingWidget, { number: 0 }],
  ["number large", nestingWidget, { number: 2 ** 53 - 1 }],
  ["number float", nestingWidget, { number: 1.5e-7 }],
  ["number NaN", nestingWidget, { number: NaN }],
  ["number Infinity", nestingWidget, { number: Infinity }],
  ["escaping", nestingWidget, { string: `a&b<c>d"e'f\r\ng\n\u0085\u2028h` }],
  ["empty string", nestingWidget, { string: "" }],
  ["utf8", nestingWidget, { string: "héllo ✓ 😀 \ud800 x \udc00" }],
  ["long string", nestingWidget, { string: "x&".repeat(5000) }],
  ["date", nestingWidget, { date: new Date("2026-12-16T10:00:00.123Z") }],
  ["date no fraction", nestingWidget, { date: new Date("2026-12-16T10:00:00.000Z") }],
  ["blob", nestingWidget, { blob: new Uint8Array([1, 2, 3, 4, 5]) }],
  ["blob padding 1", nestingWidget, { blob: new Uint8Array([1, 2, 3, 4]) }],
  ["blob empty", nestingWidget, { blob: new Uint8Array([]) }],
  ["nested", nestingWidget, { string: "a", nested: { string: "b", nested: { number: 1 } } }],
  ["list and map", nestingWidget, { list: [1, 2, 3], map: { a: "A" } }],
  [
    "s3 list",
    s3List,
    {
      Name: "n",
      IsTruncated: true,
      Contents: [{ Key: "a", Size: 1, ChecksumAlgorithm: ["CRC32"] }, { Key: "b" }],
      CommonPrefixes: [{ Prefix: "p" }],
      KeyCount: 2,
    },
  ],
  ["attributes", attributes, { id: 'a&b"c', name: "n", nested: { flag: true, value: "v" } }],
  ["attributes only", attributes, { id: "1" }],
  [
    "nested aggregates",
    nested,
    {
      listOfLists: [["a", "b"], []],
      mapOfLists: { k: ["1"] },
      mapOfStructs: { s: { a: "x" } },
      flatMap: { a: 1, b: 2 },
      renamed: [{ x: 1 }, { x: 2 }],
    },
  ],
  ["namespaces", namespaced, { a: "1", b: { v: "x" }, c: { v: "y" }, list: ["i"], map: { k: "v" } }],
  ["union", union, { union: { a: "x" } }],
  ["union struct", union, { union: { b: { v: 1 } } }],
  ["union unknown", unionStruct, { union: { $unknown: ["UK", "UV"] } }],
  ["union control", unionStructControl, { union: { $unknown: ["UK", "UV"] } }],
  ["payload member", payloadMember, { Objects: [{ Key: "a&b" }, { Key: "c", VersionId: "1" }], Quiet: false }],
];

const invalid = [
  [nestingWidget, { string: {} }],
  [nestingWidget, { date: "2026" }],
  [union, { union: { $unknown: ["a", {}] } }],
  [nestingWidget, { blob: "AAA=" }],
  [unionStruct, { union: { $unknown: ["a b", "v"] } }],
] as const;

describe.each([
  ["XmlShapeSerializer2", XmlShapeSerializer2],
  ["XmlShapeSerializer2.browser", BrowserXmlShapeSerializer2],
] as const)("%s", (_, Serializer) => {
  const v2 = new Serializer(settings);
  v2.setSerdeContext(serdeContext);

  describe("matches the tree-based serializer", () => {
    for (const [name, schema, data] of cases) {
      it(name, () => {
        v1.write(schema, data);
        const expected = v1.flush() as string;
        v2.write(schema, data);
        const actual = v2.flush();
        expect(typeof actual).toBe("string");
        expect(actual).toEqual(decode(new TextEncoder().encode(expected)));
      });
    }
  });

  it("returns independent strings from consecutive writes", () => {
    v2.write(nestingWidget, { string: "a" });
    const a = v2.flush() as string;
    v2.write(nestingWidget, { string: "b" });
    const b = v2.flush() as string;
    expect(a).toContain("<string>a</string>");
    expect(b).toContain("<string>b</string>");
  });

  it("returns independent UTF-8 bytes from consecutive writes when stringOutput is false", () => {
    const bytes = new Serializer(settings, false);
    bytes.setSerdeContext(serdeContext);
    v2.write(nestingWidget, { string: "ü" });
    const expected = v2.flush() as string;
    bytes.write(nestingWidget, { string: "ü" });
    const a = bytes.flush();
    bytes.write(nestingWidget, { string: "b" });
    const b = bytes.flush();
    expect(a).toBeInstanceOf(Uint8Array);
    expect(decode(a)).toEqual(expected);
    expect(decode(b)).toContain("<string>b</string>");
  });

  it("passes through string and blob payloads", () => {
    v2.write(0, "<a/>");
    expect(v2.flush()).toEqual("<a/>");
    const bytes = new Uint8Array([1, 2]);
    v2.write(21, bytes);
    expect(v2.flush()).toBe(bytes);
  });

  it("generates idempotency tokens", () => {
    const schema = [3, "", "Tokens", 0, ["token"], [[0, { idempotencyToken: 1 }]]] satisfies StaticStructureSchema;
    v2.write(schema, {});
    expect(v2.flush()).toMatch(/<token>[0-9a-f-]{36}<\/token>/);
  });

  it("throws for the same invalid values as the tree-based serializer", () => {
    for (const [schema, data] of invalid.slice(0, 3)) {
      expect(() => {
        v1.write(schema, data);
        v1.flush();
      }).toThrow();
      expect(() => {
        v2.write(schema, data);
        v2.flush();
      }).toThrow();
    }
  });

  it("serializes large documents", () => {
    const data = {
      string: "x".repeat(10_000),
      list: Array.from({ length: 5000 }, (_, i) => i),
    };
    v1.write(nestingWidget, data);
    const expected = v1.flush() as string;
    v2.write(nestingWidget, data);
    expect(v2.flush()).toEqual(expected);
  });
});

describe("XmlShapeSerializer2 and XmlShapeSerializer2.browser lockstep", () => {
  const node = new XmlShapeSerializer2(settings);
  const browser = new BrowserXmlShapeSerializer2(settings);
  node.setSerdeContext(serdeContext);
  browser.setSerdeContext(serdeContext);
  const outcome = (serializer: XmlShapeSerializer2 | BrowserXmlShapeSerializer2, schema: any, data: unknown) => {
    try {
      serializer.write(schema, data);
      return { value: serializer.flush() };
    } catch (e: any) {
      return { error: e?.message };
    }
  };

  for (const [name, schema, data] of cases) {
    it(name, () => {
      expect(outcome(browser, schema, data)).toEqual(outcome(node, schema, data));
    });
  }

  it("throws the same errors", () => {
    for (const [schema, data] of invalid) {
      const expected = outcome(node, schema, data);
      expect(expected.error).toBeDefined();
      expect(outcome(browser, schema, data)).toEqual(expected);
    }
  });
});
