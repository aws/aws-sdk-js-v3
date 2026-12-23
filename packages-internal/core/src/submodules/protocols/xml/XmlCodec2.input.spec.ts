import type { StaticStructureSchema, TimestampDateTimeSchema } from "@smithy/types";
import { describe, expect, test as it } from "vitest";

import { nestingWidget } from "../test-schema.spec";
import type { XmlSettings } from "./XmlCodec";
import { XmlShapeDeserializer2 } from "./XmlShapeDeserializer2";
import { XmlShapeDeserializer2 as BrowserXmlShapeDeserializer2 } from "./XmlShapeDeserializer2.browser";
import { XmlShapeSerializer2 } from "./XmlShapeSerializer2";
import { XmlShapeSerializer2 as BrowserXmlShapeSerializer2 } from "./XmlShapeSerializer2.browser";

const settings = {
  httpBindings: true,
  serviceNamespace: "namespace",
  timestampFormat: { default: 5 satisfies TimestampDateTimeSchema, useTrait: true },
  xmlNamespace: "namespace",
} satisfies XmlSettings;

const deserializers = [new XmlShapeDeserializer2(settings), new BrowserXmlShapeDeserializer2(settings)];
for (const deserializer of deserializers) {
  deserializer.setSerdeContext({} as any);
}
const serializers = [new XmlShapeSerializer2(settings), new BrowserXmlShapeSerializer2(settings)];
for (const serializer of serializers) {
  serializer.setSerdeContext({} as any);
}

const nest = (depth: number, name: string, leaf = "x") =>
  "<" + name + ">" + `<${name}>`.repeat(depth - 1) + leaf + `</${name}>`.repeat(depth);

const protoMember = [
  3,
  "",
  "ProtoStruct",
  0,
  ["__proto__", "constructor", "flat"],
  [0, 0, 0],
] satisfies StaticStructureSchema;

const protoFlat = [
  3,
  "",
  "ProtoFlat",
  0,
  ["__proto__"],
  [[[1, "", "L", 0, 0], { xmlFlattened: 1, xmlName: "item" }]],
] satisfies StaticStructureSchema;

describe.each([
  ["node", deserializers[0], serializers[0]],
  ["browser", deserializers[1], serializers[1]],
] as const)("XmlCodec2 unusual input, %s", (_, deserializer, serializer) => {
  describe("nesting", () => {
    it("throws the engine's RangeError for nesting that exhausts the stack in schema-driven reads", () => {
      expect(() => deserializer.read(nestingWidget, nest(500_000, "nested"))).toThrow(RangeError);
    });

    it("throws the engine's RangeError for nesting that exhausts the stack in generic documents", () => {
      expect(() => deserializer.read(15, nest(500_000, "a"))).toThrow(RangeError);
    });

    it("skips unknown elements nested far deeper than the limit without recursion", () => {
      const xml = `<Struct><unknown>${"<a>".repeat(200_000)}${"</a>".repeat(200_000)}</unknown><string>ok</string></Struct>`;
      expect(deserializer.read(nestingWidget, xml)).toEqual({ string: "ok" });
    });

    it("reads ordinary nesting", () => {
      expect(deserializer.read(15, nest(500, "a"))).toBeDefined();
    });

    it("recovers after a RangeError", () => {
      expect(() => deserializer.read(15, nest(500_000, "a"))).toThrow(RangeError);
      expect(deserializer.read(15, nest(10, "a"))).toBeDefined();
    });
  });

  describe("object keys", () => {
    it("writes __proto__ as an own property of a generic document", () => {
      const result = deserializer.read(15, `<a><__proto__>x</__proto__><b>y</b></a>`);
      expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
      expect(Object.getOwnPropertyNames(result)).toContain("__proto__");
      expect(result.b).toBe("y");
      expect(({} as any).x).toBeUndefined();
    });

    it("does not write to the prototype through an object-valued __proto__ element", () => {
      const result = deserializer.read(15, `<a><__proto__><extra>yes</extra></__proto__></a>`);
      expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
      expect(({} as any).extra).toBeUndefined();
      expect(result.extra).toBeUndefined();
    });

    it("merges repeated elements named like inherited properties as own arrays", () => {
      const result = deserializer.read(
        15,
        `<a><constructor>1</constructor><constructor>2</constructor><toString/></a>`
      );
      expect(result.constructor).toEqual(["1", "2"]);
      expect(Object.hasOwn(result, "toString")).toBe(true);
    });

    it("does not treat attributes named __proto__ as the prototype", () => {
      const result = deserializer.read(15, `<a __proto__="x" b="y"><c/></a>`);
      expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
      expect(result.b).toBe("y");
    });

    it("writes a __proto__ map key as an own property", () => {
      const map = [3, "", "M", 0, ["map"], [[[2, "", "Map", 0, 0, 0], 0]]] satisfies StaticStructureSchema;
      const result = deserializer.read(
        map,
        `<M><map><entry><key>__proto__</key><value>x</value></entry><entry><key>constructor</key><value>y</value></entry></map></M>`
      );
      expect(Object.getPrototypeOf(result.map)).toBe(Object.prototype);
      expect(Object.getOwnPropertyNames(result.map).sort()).toEqual(["__proto__", "constructor"]);
      expect(({} as any).x).toBeUndefined();
    });

    it("writes members named like inherited properties as own properties", () => {
      const result = deserializer.read(
        protoMember,
        `<ProtoStruct><__proto__>a</__proto__><__proto__>b</__proto__><constructor>c</constructor></ProtoStruct>`
      );
      expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
      expect(Object.getOwnPropertyNames(result).sort()).toEqual(["__proto__", "constructor"]);
      expect(result.constructor).toBe("c");
    });

    it("writes a flattened list member named __proto__ as an own property", () => {
      const result = deserializer.read(protoFlat, `<ProtoFlat><item>a</item><item>b</item></ProtoFlat>`);
      expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
      expect(Object.getOwnPropertyNames(result)).toEqual(["__proto__"]);
      expect(Object.getOwnPropertyDescriptor(result, "__proto__")?.value).toEqual(["a", "b"]);
    });
  });

  describe("constructs that are not part of AWS XML", () => {
    it("does not expand entities declared in a DOCTYPE", () => {
      const xml = `<?xml version="1.0"?><!DOCTYPE d [<!ENTITY e "expanded"><!ENTITY f SYSTEM "file:///etc/passwd">]><Struct><string>&e;&f;</string></Struct>`;
      expect(deserializer.read(nestingWidget, xml)).toEqual({ string: "" });
    });

    it("ignores attributes and elements that the schema does not name", () => {
      const xml = `<Struct onload="x" xmlns:p="urn:p"><p:other a="1">z</p:other><string unknown="1">ok</string></Struct>`;
      expect(deserializer.read(nestingWidget, xml)).toEqual({ string: "ok" });
    });

    it("ignores processing instructions and comments", () => {
      const xml = `<Struct><?pi payload?><!-- c --><string>a<?pi b?>b<!-- c -->c</string></Struct>`;
      expect(deserializer.read(nestingWidget, xml)).toEqual({ string: "abc" });
    });

    it("does not include entity references to undeclared entities", () => {
      expect(deserializer.read(nestingWidget, `<Struct><string>a&lol9;b</string></Struct>`)).toEqual({ string: "ab" });
    });
  });

  describe("large and malformed input", () => {
    it("reads a large escaped text", () => {
      const text = "&amp;".repeat(2_000_000);
      const start = Date.now();
      const result = deserializer.read(nestingWidget, `<Struct><string>${text}</string></Struct>`);
      expect(Date.now() - start).toBeLessThan(5000);
      expect(result.string.length).toBe(2_000_000);
    });

    it("limits the length of names in error messages", () => {
      const name = "n".repeat(100_000);
      try {
        deserializer.read(15, `<a><${name}></b></a>`);
        expect.unreachable();
      } catch (e: any) {
        expect(e.message.length).toBeLessThan(500);
      }
    });

    it("reports truncated input as a parse error", () => {
      for (let n = 1; n < 40; ++n) {
        const xml = `<Struct><string>hello</string><list><member>1</member></list></Struct>`.slice(0, n);
        expect(() => deserializer.read(nestingWidget, xml), xml).toThrow(/XML parse error/);
      }
    });

    it("throws only parse errors for arbitrary bytes", () => {
      let seed = 7;
      const next = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0);
      for (let n = 0; n < 5000; ++n) {
        const bytes = new Uint8Array(1 + (next() % 64));
        for (let i = 0; i < bytes.length; ++i) {
          bytes[i] = "<>/&;#x=!?-[]'\" \n\rabAB09".charCodeAt(next() % 24);
        }
        for (const schema of [nestingWidget, 15] as const) {
          try {
            deserializer.read(schema as any, bytes);
          } catch (e: any) {
            expect(e.message, new TextDecoder().decode(bytes)).toMatch(/XML parse error|Invalid|must be|not a valid/i);
          }
        }
      }
    });
  });

  describe("serializer", () => {
    it("rejects an $unknown member name that is not an XML name", () => {
      const union = [
        3,
        "",
        "Holder",
        0,
        ["union"],
        [[[4, "", "Union", 0, ["a"], [0]] as any, 0]],
      ] satisfies StaticStructureSchema;
      for (const name of ["a><evil/", "a b", "", "1a", '"x', "a&b"]) {
        expect(() => {
          serializer.write(union, { union: { $unknown: [name, "v"] } });
          serializer.flush();
        }, name).toThrow(/not a valid XML name/);
      }
      serializer.write(union, { union: { $unknown: ["p:Valid-name_1", "v"] } });
      expect(serializer.flush()).toContain("<p:Valid-name_1>v</p:Valid-name_1>");
    });

    it("escapes markup in values, map keys and attribute values", () => {
      const schema = [
        3,
        "",
        "S",
        0,
        ["attr", "text", "map"],
        [[0, { xmlAttribute: 1 }], 0, [[2, "", "M", 0, 0, 0], 0]],
      ] satisfies StaticStructureSchema;
      serializer.write(schema, {
        attr: `"><evil/>`,
        text: `</S><evil/>`,
        map: { "</key><evil/>": "<v/>" },
      });
      const xml = serializer.flush() as string;
      expect(xml).not.toContain("<evil");
      expect(xml).toContain("&lt;evil/&gt;");
    });

    it("ignores inherited enumerable map keys", () => {
      const schema = [3, "", "M", 0, ["map"], [[[2, "", "Map", 0, 0, 0], 0]]] satisfies StaticStructureSchema;
      const map = Object.create({ inherited: "x" });
      map.own = "y";
      serializer.write(schema, { map });
      const xml = serializer.flush() as string;
      expect(xml).toContain("own");
      expect(xml).not.toContain("inherited");
    });
  });
});
