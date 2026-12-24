import fc from "fast-check";
import { XMLParser } from "fast-xml-parser";
import { describe, expect, it } from "vitest";

import { NormalizedSchema } from "@smithy/core/schema";
import { NumericValue } from "@smithy/core/serde";

import { nestingWidget, unionStruct, widget } from "../../core/src/submodules/protocols/test-schema.spec";
import { attributes, nested, s3List, union } from "../../core/src/submodules/protocols/xml/xml-test-schema.spec";
import {
  parseXmlTree as parseXMLCodec2,
  XmlShapeDeserializer2,
} from "../../core/src/submodules/protocols/xml/XmlShapeDeserializer2";
import {
  parseXmlTree as parseXMLCodec2Browser,
  XmlShapeDeserializer2 as BrowserXmlShapeDeserializer2,
} from "../../core/src/submodules/protocols/xml/XmlShapeDeserializer2.browser";
import { XmlShapeSerializer2 } from "../../core/src/submodules/protocols/xml/XmlShapeSerializer2";
import { XmlShapeSerializer2 as BrowserXmlShapeSerializer2 } from "../../core/src/submodules/protocols/xml/XmlShapeSerializer2.browser";
import { parseXML } from "../src/xml-parser";

/**
 * Reference implementation used from 2020–2026 in the AWS SDK.
 */
const fxpParser = new XMLParser({
  attributeNamePrefix: "",
  processEntities: {
    enabled: true,
    maxTotalExpansions: Infinity,
  },
  htmlEntities: true,
  ignoreAttributes: false,
  ignoreDeclaration: true,
  parseTagValue: false,
  trimValues: false,
  tagValueProcessor: (_: any, val: any) => (val.trim() === "" && val.includes("\n") ? "" : undefined),
  maxNestedTags: Infinity,
});

function fxp(xml: string): any {
  return fxpParser.parse(xml, true);
}

// --- Arbitraries for generating XML structures ---

/** Safe XML tag name (letter followed by alphanumeric/dash/underscore). */
const tagName = fc
  .tuple(
    fc.constantFrom(..."abcdefghijklmnopqrstuvwxyz".split("")),
    fc.string({
      unit: fc.constantFrom(..."abcdefghijklmnopqrstuvwxyz0123456789".split("")),
      minLength: 0,
      maxLength: 8,
    })
  )
  .map(([first, rest]) => first + rest);

/** Text content safe for XML (no < or & unescaped). */
const textContent = fc.string({
  unit: fc.oneof(
    fc.constantFrom(
      ..."abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^*()_+-=[]{}|;:',./?\t\n\r".split("")
    ),
    fc.constant("&amp;"),
    fc.constant("&lt;"),
    fc.constant("&gt;"),
    fc.constant("&quot;"),
    fc.constant("&apos;")
  ),
  minLength: 0,
  maxLength: 50,
});

/** Generate a well-formed XML element (recursive). */
const xmlElement: fc.Arbitrary<string> = fc.letrec((tie) => ({
  element: fc.oneof(
    { depthSize: "small" },
    // Text element
    fc.tuple(tagName, textContent).map(([tag, text]) => `<${tag}>${text}</${tag}>`),
    // Self-closing
    tagName.map((tag) => `<${tag}/>`),
    // Empty element
    tagName.map((tag) => `<${tag}></${tag}>`),
    // Element with attribute
    fc
      .tuple(tagName, tagName, textContent, textContent)
      .map(([tag, attr, attrVal, text]) => `<${tag} ${attr}="${attrVal.replace(/"/g, "&quot;")}">${text}</${tag}>`),
    // Nested elements
    fc
      .tuple(tagName, fc.array(tie("element") as fc.Arbitrary<string>, { minLength: 1, maxLength: 4 }))
      .map(([tag, children]) => `<${tag}>${children.join("")}</${tag}>`)
  ),
})).element;

/** Generate a complete well-formed XML document. */
const xmlDocument = fc
  .tuple(
    fc.boolean(), // include xml declaration?
    xmlElement
  )
  .map(([decl, root]) => (decl ? `<?xml version="1.0" encoding="UTF-8"?>${root}` : root));

describe("xml-parser fuzz testing", () => {
  it("should never crash on arbitrary strings", { timeout: 60_000 }, () => {
    fc.assert(
      fc.property(fc.string({ unit: "grapheme-composite", minLength: 0, maxLength: 500 }), (input) => {
        for (const parse of [parseXML, parseXMLCodec2, parseXMLCodec2Browser]) {
          try {
            parse(input);
          } catch (e: any) {
            // Errors are acceptable — crashes/hangs are not.
            expect(e).toBeInstanceOf(Error);
            expect(e.message).toContain("@aws-sdk XML parse error");
          }
        }
      }),
      { numRuns: 10_000 }
    );
  });

  it(
    "should agree with AwsXmlParser on arbitrary strings, including whether they are accepted",
    { timeout: 60_000 },
    () => {
      const outcome = (parse: (xml: string) => any) => {
        try {
          return { value: parse(arbitraryXml) };
        } catch {
          return { error: true };
        }
      };
      let arbitraryXml = "";
      fc.assert(
        fc.property(
          fc.string({
            unit: fc.constantFrom(..."ab<>/&;#x01 \n\r\t\"'=!?-[]CDATA".split("")),
            minLength: 0,
            maxLength: 60,
          }),
          (input) => {
            arbitraryXml = input;
            expect(outcome(parseXMLCodec2)).toEqual(outcome(parseXML));
            expect(outcome(parseXMLCodec2Browser)).toEqual(outcome(parseXML));
          }
        ),
        { numRuns: 20_000 }
      );
    }
  );

  it("should agree with AwsXmlParser on mutated well-formed XML", { timeout: 60_000 }, () => {
    const mutation = fc.record({
      position: fc.nat(1000),
      length: fc.integer({ min: 0, max: 3 }),
      insert: fc.string({ unit: fc.constantFrom(..."<>/&;#x \n\r\t\"'=!?-[]ab".split("")), maxLength: 4 }),
    });
    const outcome = (parse: (xml: string) => any, xml: string) => {
      try {
        return { value: parse(xml) };
      } catch {
        return { error: true };
      }
    };
    fc.assert(
      fc.property(xmlDocument, fc.array(mutation, { minLength: 1, maxLength: 3 }), (xml, mutations) => {
        let mutated = xml;
        for (const { position, length, insert } of mutations) {
          const at = position % (mutated.length + 1);
          mutated = mutated.slice(0, at) + insert + mutated.slice(at + length);
        }
        expect(outcome(parseXMLCodec2, mutated), mutated).toEqual(outcome(parseXML, mutated));
        expect(outcome(parseXMLCodec2Browser, mutated), mutated).toEqual(outcome(parseXML, mutated));
      }),
      { numRuns: 20_000 }
    );
  });

  it("should agree with AwsXmlParser on random markup fragments", { timeout: 60_000 }, () => {
    const fragment = fc.constantFrom(
      ...[
        "<a>",
        "</a>",
        "<b x='1'>",
        "<b x=\"1\" y='&amp;'>",
        "</b>",
        "<c/>",
        "<c />",
        "<c a=1/>",
        "<c a/>",
        "<c a b='1'/>",
        "<!-- x -->",
        "<!--",
        "-->",
        "<![CDATA[",
        "]]>",
        "<![CDATA[<z>&amp;]]>",
        "<?pi x?>",
        '<?xml version="1.0"?>',
        "<!DOCTYPE d [<!ENTITY e 'v'>]>",
        "<!doctype x>",
        "<!x>",
        "<!>",
        "<>",
        "</>",
        "< a>",
        "</ a >",
        "<a\n>",
        "<a\r\nb='1'>",
        "&amp;",
        "&lt;",
        "&#65;",
        "&#x1F600;",
        "&#xD;",
        "&bogus;",
        "&",
        "&#;",
        "&#x;",
        "text",
        " ",
        "\n",
        "\r\n",
        "\r",
        "\t",
        "é",
        "😀",
        "=",
        "'",
        '"',
        "<",
        ">",
        "/",
        "?",
        "!",
        "-",
        "[",
        "]",
      ]
    );
    const outcome = (parse: (xml: string) => any, xml: string) => {
      try {
        return { value: parse(xml) };
      } catch {
        return { error: true };
      }
    };
    fc.assert(
      fc.property(fc.array(fragment, { minLength: 1, maxLength: 30 }), (fragments) => {
        const xml = fragments.join("");
        expect(outcome(parseXMLCodec2, xml), JSON.stringify(xml)).toEqual(outcome(parseXML, xml));
        expect(outcome(parseXMLCodec2Browser, xml), JSON.stringify(xml)).toEqual(outcome(parseXML, xml));
      }),
      { numRuns: 30_000 }
    );
  });

  it("should match fast-xml-parser on well-formed XML", { timeout: 60_000 }, () => {
    fc.assert(
      fc.property(xmlDocument, (xml) => {
        const reference = fxp(xml);
        expect(parseXML(xml)).toEqual(reference);
        expect(parseXMLCodec2(xml)).toEqual(reference);
        expect(parseXMLCodec2Browser(xml)).toEqual(reference);
      }),
      { numRuns: 10_000 }
    );
  });

  it("should not hang on pathological inputs (deeply nested)", { timeout: 30_000 }, () => {
    fc.assert(
      fc.property(fc.integer({ min: 50, max: 500 }), (depth) => {
        const open = Array.from({ length: depth }, (_, i) => `<t${i}>`).join("");
        const close = Array.from({ length: depth }, (_, i) => `</t${depth - 1 - i}>`).join("");
        const xml = open + "x" + close;
        expect(parseXML(xml)).toBeDefined();
        expect(parseXMLCodec2(xml)).toEqual(parseXML(xml));
        expect(parseXMLCodec2Browser(xml)).toEqual(parseXML(xml));
      }),
      { numRuns: 100 }
    );
  });

  it("should not hang on repeated entity-like patterns", { timeout: 30_000 }, () => {
    fc.assert(
      fc.property(
        fc.tuple(
          fc.integer({ min: 100, max: 5000 }),
          fc.string({ unit: fc.constantFrom(..."abcdefg&;#x0123456789".split("")), minLength: 1, maxLength: 20 })
        ),
        ([count, pattern]) => {
          const xml = `<r>${pattern.repeat(count)}</r>`;
          for (const parse of [parseXML, parseXMLCodec2, parseXMLCodec2Browser]) {
            try {
              parse(xml);
            } catch (e: any) {
              expect(e).toBeInstanceOf(Error);
            }
          }
        }
      ),
      { numRuns: 500 }
    );
  });

  it("should handle random byte sequences as text content without crashing", { timeout: 30_000 }, () => {
    fc.assert(
      fc.property(fc.tuple(tagName, fc.uint8Array({ minLength: 0, maxLength: 200 })), ([tag, bytes]) => {
        const text = Array.from(bytes)
          .map((b) => `&#x${b.toString(16)};`)
          .join("");
        const xml = `<${tag}>${text}</${tag}>`;
        for (const parse of [parseXML, parseXMLCodec2, parseXMLCodec2Browser]) {
          const result = parse(xml);
          expect(result).toBeDefined();
          expect(result[tag]).toBeDefined();
        }
      }),
      { numRuns: 2_000 }
    );
  });

  it("should handle duplicate sibling tags consistently with reference", { timeout: 30_000 }, () => {
    fc.assert(
      fc.property(
        fc.tuple(tagName, tagName, fc.array(textContent, { minLength: 1, maxLength: 10 })),
        ([root, child, values]) => {
          const children = values.map((v) => `<${child}>${v}</${child}>`).join("");
          const xml = `<${root}>${children}</${root}>`;
          expect(parseXML(xml)).toEqual(fxp(xml));
          expect(parseXMLCodec2(xml)).toEqual(fxp(xml));
          expect(parseXMLCodec2Browser(xml)).toEqual(fxp(xml));
        }
      ),
      { numRuns: 5_000 }
    );
  });

  it("should reject malformed XML with a clean error", { timeout: 30_000 }, () => {
    const malformedXml = fc.oneof(
      // Unclosed tag
      tagName.map((t) => `<${t}>`),
      // Mismatched tags
      fc
        .tuple(tagName, tagName)
        .filter(([a, b]) => a !== b)
        .map(([a, b]) => `<${a}></${b}>`),
      // Missing closing >
      tagName.map((t) => `<${t}`),
      // Double opening
      tagName.map((t) => `<<${t}>x</${t}>`),
      // Just text
      textContent.filter((t) => t.length > 0 && !t.includes("<"))
    );

    fc.assert(
      fc.property(malformedXml, (xml) => {
        expect(() => parseXML(xml)).toThrowError();
        expect(() => parseXMLCodec2(xml)).toThrowError();
        expect(() => parseXMLCodec2Browser(xml)).toThrowError();
      }),
      { numRuns: 5_000 }
    );
  });

  describe("schema reads agree between XmlShapeDeserializer2 and XmlShapeDeserializer2.browser", () => {
    const settings = {
      httpBindings: true,
      serviceNamespace: "namespace",
      timestampFormat: { default: 5 as const, useTrait: true },
      xmlNamespace: "namespace",
    };
    const node = new XmlShapeDeserializer2(settings);
    const browser = new BrowserXmlShapeDeserializer2(settings);
    const schemas = [widget, nestingWidget, unionStruct, s3List, attributes, nested, union];

    const names = new Set(["member", "entry", "key", "value", "item", "x"]);
    const collect = (ns: NormalizedSchema, depth: number): void => {
      const traits = ns.getMergedTraits();
      if (traits.xmlName) {
        names.add(traits.xmlName);
      }
      if (depth > 4) {
        return;
      }
      if (ns.isStructSchema()) {
        names.add(ns.getName() ?? "x");
        for (const [name, member] of ns.structIterator()) {
          names.add(member.getMemberTraits().xmlName ?? name);
          collect(member, depth + 1);
        }
      } else if (ns.isListSchema()) {
        collect(ns.getValueSchema(), depth + 1);
      } else if (ns.isMapSchema()) {
        collect(ns.getKeySchema(), depth + 1);
        collect(ns.getValueSchema(), depth + 1);
      }
    };
    for (const schema of schemas) {
      collect(NormalizedSchema.of(schema), 0);
    }
    const name = fc.constantFrom(...names);
    const text = fc.oneof(
      textContent,
      fc.constantFrom(
        "2024-05-01T12:34:56.100Z",
        "2026-02-29T10:00:00.000Z",
        "1969-12-31T23:59:59.999Z",
        "0",
        "-1",
        "12.5",
        "NaN",
        "true",
        "false",
        "QUFBQQ==",
        "10000000000000000000000054321",
        "&quot;etag&quot;",
        "&#65;&#x42;",
        "<![CDATA[<raw>&]]>",
        "<!-- c -->",
        " \n "
      )
    );
    const element: fc.Arbitrary<string> = fc.letrec((tie) => ({
      element: fc.oneof(
        { depthSize: "small" },
        fc.tuple(name, text).map(([tag, value]) => `<${tag}>${value}</${tag}>`),
        name.map((tag) => `<${tag}/>`),
        fc
          .tuple(name, name, textContent, text)
          .map(
            ([tag, attr, attrValue, value]) =>
              `<${tag} ${attr}="${attrValue.replace(/"/g, "&quot;")}">${value}</${tag}>`
          ),
        fc
          .tuple(name, fc.array(fc.oneof(tie("element") as fc.Arbitrary<string>, text), { minLength: 1, maxLength: 5 }))
          .map(([tag, children]) => `<${tag}>${children.join("")}</${tag}>`)
      ),
    })).element;
    // Media type strings carry function properties, which toEqual compares by identity.
    const normalize = (value: any): any => {
      if (value instanceof String) {
        return { string: String(value) };
      }
      if (Array.isArray(value)) {
        return value.map(normalize);
      }
      if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
        const out: any = {};
        for (const key of Object.keys(value)) {
          out[key] = normalize(value[key]);
        }
        return out;
      }
      return value;
    };
    const outcome = (read: () => unknown) => {
      try {
        return { value: normalize(read()) };
      } catch {
        return { error: true };
      }
    };

    it("agree on generated documents", { timeout: 60_000 }, () => {
      fc.assert(
        fc.property(fc.constantFrom(...schemas), fc.boolean(), element, (schema, declaration, root) => {
          const xml = declaration ? `<?xml version="1.0" encoding="UTF-8"?>\n${root}` : root;
          expect(
            outcome(() => browser.read(schema, xml)),
            xml
          ).toEqual(outcome(() => node.read(schema, xml)));
          expect(
            outcome(() => browser.read(15, xml)),
            xml
          ).toEqual(outcome(() => node.read(15, xml)));
        }),
        { numRuns: 20_000 }
      );
    });

    it("agree on mutated generated documents, and throw where parseXML throws", { timeout: 60_000 }, () => {
      const mutation = fc.record({
        position: fc.nat(1000),
        length: fc.integer({ min: 0, max: 3 }),
        insert: fc.string({ unit: fc.constantFrom(..."<>/&;#x \n\t\"'=!?-[]ab".split("")), maxLength: 4 }),
      });
      fc.assert(
        fc.property(
          fc.constantFrom(...schemas),
          element,
          fc.array(mutation, { minLength: 1, maxLength: 3 }),
          (schema, xml, mutations) => {
            let mutated = xml;
            for (const { position, length, insert } of mutations) {
              const at = position % (mutated.length + 1);
              mutated = mutated.slice(0, at) + insert + mutated.slice(at + length);
            }
            const result = outcome(() => node.read(schema, mutated));
            expect(
              outcome(() => browser.read(schema, mutated)),
              mutated
            ).toEqual(result);
            // An empty body is an empty response, not XML.
            if (mutated.length > 0 && outcome(() => parseXML(mutated)).error) {
              expect(result.error, mutated).toBe(true);
            }
          }
        ),
        { numRuns: 20_000 }
      );
    });
  });

  describe("schema writes agree between XmlShapeSerializer2 and XmlShapeSerializer2.browser", () => {
    const settings = {
      serviceNamespace: "namespace",
      timestampFormat: { default: 5 as const, useTrait: true },
      xmlNamespace: "namespace",
    };
    const node = new XmlShapeSerializer2(settings);
    const browser = new BrowserXmlShapeSerializer2(settings);
    const schemas = [widget, nestingWidget, unionStruct, s3List, attributes, nested, union];

    const string = fc.oneof(
      fc.string({ unit: fc.constantFrom(..."ab<>&\"' \r\n\u0085\u2028\ud800\udc00\u00fc".split("")), maxLength: 8 }),
      fc.string({ maxLength: 8 })
    );
    const wrong = fc.constantFrom<unknown>(null, "x", 1, true, {}, [], new Date(0), new Uint8Array([1]));
    const valueOf = (ns: NormalizedSchema, depth: number): fc.Arbitrary<unknown> => {
      let right: fc.Arbitrary<unknown>;
      if (ns.isListSchema()) {
        right =
          depth > 3
            ? fc.constant([])
            : fc.array(fc.oneof(valueOf(ns.getValueSchema(), depth + 1), fc.constantFrom(null, undefined)), {
                maxLength: 3,
              });
      } else if (ns.isMapSchema()) {
        right =
          depth > 3
            ? fc.constant({})
            : fc.dictionary(string, fc.oneof(valueOf(ns.getValueSchema(), depth + 1), fc.constant(undefined)), {
                maxKeys: 3,
              });
      } else if (ns.isStructSchema()) {
        const members = [...ns.structIterator()];
        right =
          depth > 3
            ? fc.constant({})
            : ns.isUnionSchema()
              ? fc.oneof(
                  ...members.map(([name, member]) => valueOf(member, depth + 1).map((v) => ({ [name]: v }))),
                  fc
                    .tuple(fc.constantFrom("U", "a b", "p:x"), fc.oneof(string, wrong))
                    .map(($unknown) => ({ $unknown }))
                )
              : fc.record(Object.fromEntries(members.map(([name, member]) => [name, valueOf(member, depth + 1)])), {
                  requiredKeys: [],
                });
      } else if (ns.isTimestampSchema()) {
        right = fc.date({ min: new Date(-1e13), max: new Date(1e13), noInvalidDate: true });
      } else if (ns.isBlobSchema()) {
        right = fc.uint8Array({ maxLength: 6 });
      } else if (ns.isBigIntegerSchema()) {
        right = fc.bigInt();
      } else if (ns.isBigDecimalSchema()) {
        right = fc.oneof(fc.constant(new NumericValue("0.1", "bigDecimal")), fc.double());
      } else if (ns.isBooleanSchema()) {
        right = fc.boolean();
      } else if (ns.isNumericSchema()) {
        right = fc.oneof(fc.integer(), fc.double());
      } else {
        right = string;
      }
      return fc.oneof({ arbitrary: right, weight: 9 }, { arbitrary: wrong, weight: 1 });
    };
    const outcome = (serializer: XmlShapeSerializer2 | BrowserXmlShapeSerializer2, schema: any, value: unknown) => {
      try {
        serializer.write(schema, value);
        return { value: serializer.flush() };
      } catch (e: any) {
        return { error: e?.message };
      }
    };

    for (const schema of schemas) {
      const ns = NormalizedSchema.of(schema);
      it(`agree on generated values for ${ns.getName()}`, { timeout: 60_000 }, () => {
        fc.assert(
          fc.property(valueOf(ns, 0), (value) => {
            expect(outcome(browser, schema, value)).toEqual(outcome(node, schema, value));
          }),
          { numRuns: 3_000 }
        );
      });
    }
  });
});
