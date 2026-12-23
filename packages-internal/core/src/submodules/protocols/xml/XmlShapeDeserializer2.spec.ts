import { NumericValue } from "@smithy/core/serde";
import { NormalizedSchema } from "@smithy/core/schema";
import type { StaticStructureSchema } from "@smithy/types";
import { describe, expect, test as it } from "vitest";

import { nestingWidget, unionStruct, unionStructControl, widget } from "../test-schema.spec";
import { attributes, nested, s3List, union } from "./xml-test-schema.spec";
import type { XmlSettings } from "./XmlCodec";
import { XmlShapeDeserializer } from "./XmlShapeDeserializer";
import { XmlShapeDeserializer2 } from "./XmlShapeDeserializer2";
import { XmlShapeDeserializer2 as BrowserXmlShapeDeserializer2 } from "./XmlShapeDeserializer2.browser";
import { XmlShapeSerializer } from "./XmlShapeSerializer";
import { XmlShapeSerializer2 } from "./XmlShapeSerializer2";

const settings = {
  httpBindings: true,
  serviceNamespace: "namespace",
  timestampFormat: { default: 5, useTrait: true },
  xmlNamespace: "namespace",
} satisfies XmlSettings;

const textRoot = [
  3,
  "ns",
  "GetBucketLocationOutput",
  { xmlName: "LocationConstraint" },
  ["LocationConstraint"],
  [0],
] satisfies StaticStructureSchema;

const v1 = new XmlShapeDeserializer(settings);
const node = new XmlShapeDeserializer2(settings);
const browser = new BrowserXmlShapeDeserializer2(settings);
const encode = (s: string) => new TextEncoder().encode(s);

const cases: Array<[string, any, string]> = [
  [
    "widget",
    widget,
    `<Struct xmlns="namespace"><blob>QUFBQQ==</blob><timestamp>0</timestamp><bigint>10000000000000000000000054321</bigint><bigdecimal>0.1</bigdecimal><scalar>12</scalar></Struct>`,
  ],
  ["empty root", widget, `<Struct/>`],
  ["empty root with close", widget, `<Struct></Struct>`],
  [
    "declaration, comment, doctype",
    widget,
    `<?xml version="1.0"?>\n<!-- c -->\n<!DOCTYPE x [<!ELEMENT x ANY>]>\n<Struct><scalar>1</scalar></Struct>\n`,
  ],
  ["list", widget, `<Struct><list><member>a</member><member/><member>c</member></list></Struct>`],
  [
    "whitespace in structure",
    widget,
    `<Struct>\n  <list>\n    <member>a</member>\n    <member>b</member>\n  </list>\n  <scalar>\n  </scalar>\n</Struct>`,
  ],
  ["empty list element", widget, `<Struct><list/><sparseList></sparseList></Struct>`],
  [
    "map",
    widget,
    `<Struct><map><entry><key>a</key><value>1</value></entry><entry><value>2</value><key>b</key></entry></map></Struct>`,
  ],
  ["__proto__ key", widget, `<Struct><map><entry><key>__proto__</key><value>1</value></entry></map></Struct>`],
  [
    "unknown children",
    widget,
    `<Struct><a><b x="1">t</b><c/></a><scalar>5</scalar><!-- x --><?pi?><z>&amp;</z></Struct>`,
  ],
  ["unknown child with quoted gt", widget, `<Struct><a title="a>b" other='c>d'><b/></a><scalar>5</scalar></Struct>`],
  [
    "entities",
    nestingWidget,
    `<Struct><string>a &amp; b &lt;c&gt; &quot;d&quot; &apos;e&apos; &#65;&#x42;&#x1F600; &unknown; &#x1234567; &;</string></Struct>`,
  ],
  ["stray ampersand", nestingWidget, `<Struct><string>a & b &amp c</string></Struct>`],
  ["crlf", nestingWidget, `<Struct><string>a\r\nb\rc\n</string></Struct>`],
  ["cdata", nestingWidget, `<Struct><string>a<![CDATA[<b>&amp;</b>\r\n]]>c</string></Struct>`],
  ["comment inside text", nestingWidget, `<Struct><string>a<!-- x -->b<?pi x?>c</string></Struct>`],
  ["whitespace only text with newline", nestingWidget, `<Struct><string>\n  </string></Struct>`],
  ["whitespace only text without newline", nestingWidget, `<Struct><string>  </string></Struct>`],
  ["leading whitespace text", nestingWidget, `<Struct><string>  a b  </string></Struct>`],
  ["child elements in simple member", nestingWidget, `<Struct><string>a<b>x</b>c</string></Struct>`],
  ["utf8", nestingWidget, `<Struct><string>héllo wörld ✓ 😀</string></Struct>`],
  ["numbers", nestingWidget, `<Struct><number>-12</number></Struct>`],
  ["number float", nestingWidget, `<Struct><number>1.5e3</number></Struct>`],
  ["number NaN", nestingWidget, `<Struct><number>NaN</number></Struct>`],
  ["number Infinity", nestingWidget, `<Struct><number>-Infinity</number></Struct>`],
  ["number empty", nestingWidget, `<Struct><number></number></Struct>`],
  ["number large", nestingWidget, `<Struct><number>12345678901234567890</number></Struct>`],
  ["number minus only", nestingWidget, `<Struct><number>-</number></Struct>`],
  ["timestamp default", nestingWidget, `<Struct><date>2026-12-16T10:00:00.000Z</date></Struct>`],
  ["timestamp no fraction", nestingWidget, `<Struct><date>2026-12-16T10:00:00Z</date></Struct>`],
  ["timestamp fraction", nestingWidget, `<Struct><date>2026-12-16T10:00:00.123456Z</date></Struct>`],
  ["timestamp fraction 999", nestingWidget, `<Struct><date>2026-12-16T10:00:00.999Z</date></Struct>`],
  ["timestamp offset", nestingWidget, `<Struct><date>2026-12-16T10:00:00+01:00</date></Struct>`],
  ["timestamp leap day", nestingWidget, `<Struct><date>2024-02-29T23:59:59Z</date></Struct>`],
  ["timestamp day 31", nestingWidget, `<Struct><date>2026-12-31T23:59:59.5Z</date></Struct>`],
  ["blob", nestingWidget, `<Struct><blob>QUFBQQ==</blob></Struct>`],
  [
    "nested",
    nestingWidget,
    `<Struct><string>a</string><nested><string>b</string><nested><number>1</number></nested></nested></Struct>`,
  ],
  [
    "nested list and map",
    nestingWidget,
    `<Struct><list><member>1</member><member>2</member></list><map><entry><key>k</key><value>v</value></entry></map></Struct>`,
  ],
  [
    "s3 list",
    s3List,
    `<?xml version="1.0" encoding="UTF-8"?>\n<ListBucketResult xmlns="http://s3.amazonaws.com/doc/2006-03-01/"><Name>bench</Name><IsTruncated>false</IsTruncated><KeyCount>2</KeyCount><Contents><Key>a&amp;b</Key><LastModified>2026-12-16T10:00:00.000Z</LastModified><ETag>&quot;abc&quot;</ETag><ChecksumAlgorithm>CRC32</ChecksumAlgorithm><ChecksumAlgorithm>SHA1</ChecksumAlgorithm><Size>10</Size><StorageClass>STANDARD</StorageClass><Owner><ID>1</ID><DisplayName>x</DisplayName></Owner></Contents><Contents><Key>b</Key><Size>0</Size></Contents><CommonPrefixes><Prefix>p/</Prefix></CommonPrefixes></ListBucketResult>`,
  ],
  [
    "s3 list interleaved flat members",
    s3List,
    `<ListBucketResult><Contents><Key>a</Key></Contents><Name>n</Name><Contents><Key>b</Key></Contents></ListBucketResult>`,
  ],
  ["s3 list empty", s3List, `<ListBucketResult><Name>n</Name><IsTruncated>true</IsTruncated></ListBucketResult>`],
  [
    "attributes",
    attributes,
    `<Attributes id="7" other="x"><Name>n</Name><nested flag='true'><value>3</value></nested></Attributes>`,
  ],
  ["attributes with entities", attributes, `<Attributes id="a&amp;b &lt; &#65;"/>`],
  [
    "nested aggregates",
    nested,
    `<Nested><listOfLists><item><member>a</member><member>b</member></item><item/></listOfLists><mapOfLists><entry><key>k</key><value><member>1</member></value></entry></mapOfLists><mapOfStructs><entry><key>s</key><value><a>x</a></value></entry></mapOfStructs><Tag><key>a</key><value>1</value></Tag><Tag><key>b</key><value>2</value></Tag><Things><Elem><x>1</x></Elem><Elem><x>2</x></Elem></Things></Nested>`,
  ],
  ["union known", union, `<Holder><union><a>x</a></union></Holder>`],
  ["union struct", union, `<Holder><union><b><v>1</v></b></union></Holder>`],
  ["union unknown", union, `<Holder><union><zz><y>1</y><y>2</y></zz></union></Holder>`],
  ["union unknown text", unionStruct, `<UnionStruct><union><UK>UV</UK></union></UnionStruct>`],
  ["union control", unionStructControl, `<UnionStruct><union><UK>UV</UK></union></UnionStruct>`],
  ["document", widget, `<Struct><document><a>1</a><a>2</a><b x="y">t</b></document></Struct>`],
  [
    "root text as member",
    textRoot,
    `<?xml version="1.0" encoding="UTF-8"?>\n<LocationConstraint xmlns="http://s3.amazonaws.com/doc/2006-03-01/">eu-west-1</LocationConstraint>`,
  ],
  ["root text as member, empty", textRoot, `<LocationConstraint xmlns="namespace"/>`],
];

describe.each([
  ["XmlShapeDeserializer2", node],
  ["XmlShapeDeserializer2.browser", browser],
] as const)("%s", (_, v2) => {
  describe("matches the tree-based deserializer", () => {
    for (const [name, schema, xml] of cases) {
      it(name, () => {
        const expected = v1.read(schema, xml);
        expect(v2.read(schema, xml)).toEqual(expected);
        expect(v2.read(schema, encode(xml))).toEqual(expected);
        const padded = new Uint8Array(xml.length * 3 + 8);
        const bytes = encode(xml);
        padded.set(bytes, 3);
        expect(v2.read(schema, padded.subarray(3, 3 + bytes.length))).toEqual(expected);
      });
    }
  });

  describe("generic documents match the tree-based deserializer", () => {
    const documents = [
      `<ErrorResponse><Error><Type>Sender</Type><Code>NoSuchKey</Code><Message>The key &amp; \"x\" does not exist</Message></Error><RequestId>abc</RequestId></ErrorResponse>`,
      `<Error><Code>AccessDenied</Code><Message>Denied</Message><RequestId>1</RequestId><HostId>h</HostId></Error>`,
      `<?xml version="1.0" encoding="UTF-8"?>\n<Error>\n  <Code>SlowDown</Code>\n  <Message>Reduce your rate</Message>\n</Error>\n`,
      `<a x="1" y='2'>text</a>`,
      `<a x="1"/>`,
      `<a/>`,
      `<a></a>`,
      `<a>  </a>`,
      `<a>\n</a>`,
      `<a>1<b>2</b>3</a>`,
      `<a><b>1</b><b>2</b><b>3</b></a>`,
      `<a><b x="1">t</b><b>u</b></a>`,
      `<a><!-- c --><b><![CDATA[<z>&amp;\r\n]]></b><?pi?>text</a>`,
      `<a>t<b/>u</a>`,
      `<a xmlns="urn:x" xmlns:p="urn:p"><p:b p:c="d">e</p:b></a>`,
      `<a __proto__="x"/>`,
      `<a>&#65;&#x42;&unknown;&amp;amp;&</a>`,
      `<a>héllo 😀</a>`,
      `<a>\r\nx\r\n</a>`,
    ];
    for (const xml of documents) {
      it(xml.slice(0, 60), () => {
        expect(v2.read(15, xml)).toEqual(v1.read(15, xml));
        expect(v2.read(15, encode(xml))).toEqual(v1.read(15, xml));
      });
    }

    it("reads a key from the tree, as AwsQuery does", () => {
      const xml = `<Response><Result><string>a</string><list><member>1</member><member>2</member></list></Result></Response>`;
      expect(v2.read(nestingWidget, xml, "Result")).toEqual(v1.read(nestingWidget, xml, "Result"));
      expect(v2.read(nestingWidget, xml, "Missing")).toEqual(v1.read(nestingWidget, xml, "Missing"));
    });

    it("throws for the same malformed documents", () => {
      for (const xml of [`<a><b></a>`, `<a>`, `<a b=1/>`, `<a><!-- x </a>`, ``, `<?xml?>`]) {
        let expected: unknown;
        try {
          expected = v1.read(15, xml);
        } catch {
          expected = "throws";
        }
        let actual: unknown;
        try {
          actual = v2.read(15, xml);
        } catch {
          actual = "throws";
        }
        expect(actual, xml).toEqual(expected);
      }
    });

    it("reads event payload members", () => {
      const event = [
        3,
        "ns",
        "Event",
        0,
        ["Payload"],
        [[[3, "ns", "Stats", 0, ["Scanned"], [1]], { eventPayload: 1 }]],
      ] satisfies StaticStructureSchema;
      const outer = [3, "ns", "Outer", 0, ["Event"], [[event, { eventPayload: 1 }]]] satisfies StaticStructureSchema;
      const member = NormalizedSchema.of(outer).getMemberSchema("Event");
      const xml = `<Stats><Scanned>5</Scanned></Stats>`;
      expect(v2.read(member, xml)).toEqual(v1.read(member, xml));
    });
  });

  it("deserializes typed values", () => {
    const out = v2.read(
      widget,
      `<Struct><blob>QUFBQQ==</blob><timestamp>0</timestamp><bigint>10000000000000000000000054321</bigint><bigdecimal>0.10000000000000000000000054321</bigdecimal></Struct>`
    );
    expect(out).toEqual({
      blob: new Uint8Array([65, 65, 65, 65]),
      timestamp: new Date(0),
      bigint: BigInt("10000000000000000000000054321"),
      bigdecimal: new NumericValue("0.10000000000000000000000054321", "bigDecimal"),
    });
  });

  it("keeps the last of repeated scalar members", () => {
    expect(v2.read(nestingWidget, `<Struct><string>a</string><string>b</string></Struct>`)).toEqual({ string: "b" });
  });

  describe("S3 GetBucketLocation response", () => {
    const element = `<LocationConstraint xmlns="http://s3.amazonaws.com/doc/2006-03-01/">eu-west-1</LocationConstraint>`;
    for (const [name, deserializer] of [
      ["XmlShapeDeserializer", v1],
      [_, v2],
    ] as const) {
      for (const [variant, xml] of [
        ["with XML declaration", `<?xml version="1.0" encoding="UTF-8"?>\n${element}`],
        ["without XML declaration", element],
      ]) {
        it(`${name} reads the root element's text, ${variant}`, () => {
          expect(deserializer.read(textRoot, xml)).toEqual({ LocationConstraint: "eu-west-1" });
        });
      }
    }
  });

  it("returns an empty object for an empty body", () => {
    expect(v2.read(widget, new Uint8Array(0))).toEqual({});
    expect(v2.read(widget, "")).toEqual({});
  });

  it("reads the datetime fast path as the general parser does", () => {
    const stamps = [
      "2026-12-16T10:00:00Z",
      "2026-12-16t10:00:00z",
      "1969-12-31T23:59:59.999Z",
      "2026-02-28T00:00:00.001Z",
      "2026-12-16T10:00:00.5Z",
      "2026-12-16T10:00:00.123456789012Z",
      "2026-12-16T10:00:60Z",
      "2026-02-29T10:00:00Z",
      "2026-12-16T24:00:00Z",
      "0050-12-16T10:00:00Z",
      "2026-12-16T10:00:00",
      "2026-12-16 10:00:00Z",
    ];
    for (const stamp of stamps) {
      const xml = `<Struct><date>${stamp}</date></Struct>`;
      let expected: any;
      let expectedError: any;
      try {
        expected = v1.read(nestingWidget, xml);
      } catch (e) {
        expectedError = e;
      }
      if (expectedError) {
        expect(() => v2.read(nestingWidget, xml), stamp).toThrow();
      } else {
        expect(v2.read(nestingWidget, xml), stamp).toEqual(expected);
      }
    }
  });

  describe("malformed input", () => {
    const bad = [
      ["mismatched tags", `<Struct><string>a</strin></Struct>`],
      ["mismatched root", `<Struct><string>a</string></Struc>`],
      ["truncated text", `<Struct><string>a`],
      ["truncated struct", `<Struct><string>a</string>`],
      ["truncated tag", `<Struct><string`],
      ["no root", `<?xml version="1.0"?>`],
      ["text before root", `hello <Struct/>`],
      ["unclosed comment", `<Struct><!-- x</Struct>`],
      ["unterminated attribute", `<Struct a="x></Struct>`],
    ];
    for (const [name, xml] of bad) {
      it(`throws for ${name}`, () => {
        expect(() => v1.read(nestingWidget, xml)).toThrow();
        expect(() => v2.read(nestingWidget, xml)).toThrow();
      });
    }

    it("attaches the response body text to parse errors", () => {
      try {
        v2.read(nestingWidget, `<Struct><string>a</strin></Struct>`);
        expect.unreachable();
      } catch (e: any) {
        expect(e.$responseBodyText).toEqual(`<Struct><string>a</strin></Struct>`);
      }
    });
  });

  it("delegates the key parameter to the tree-based reader", () => {
    const xml = `<Response><Result><string>a</string></Result></Response>`;
    expect(v2.read(nestingWidget, xml, "Result")).toEqual(v1.read(nestingWidget, xml, "Result"));
  });

  describe("round trips", () => {
    const serializer = new XmlShapeSerializer(settings);
    const serializer2 = new XmlShapeSerializer2(settings);
    serializer.setSerdeContext({ base64Encoder: (b: Uint8Array) => Buffer.from(b).toString("base64") } as any);
    serializer2.setSerdeContext({ base64Encoder: (b: Uint8Array) => Buffer.from(b).toString("base64") } as any);

    const alphabet = [
      "a",
      "b",
      "Z",
      "0",
      " ",
      "&",
      "<",
      ">",
      '"',
      "'",
      "\r",
      "\n",
      "\t",
      "é",
      "✓",
      "😀",
      "\u2028",
      "\u0085",
      ";",
      "#",
    ];
    let seed = 12345;
    const random = (n: number) => {
      seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
      return seed % n;
    };
    const randomString = () => {
      let out = "";
      for (let i = random(12); i > 0; --i) {
        out += alphabet[random(alphabet.length)];
      }
      return out;
    };

    it("reads what the serializers write, as the tree-based deserializer does", () => {
      for (let n = 0; n < 500; ++n) {
        const data = {
          string: randomString(),
          number: random(1_000_000) - 500_000,
          date: new Date(random(2 ** 31) * 1000 + random(1000)),
          list: Array.from({ length: random(4) }, () => random(100)),
          map: Object.fromEntries(Array.from({ length: random(4) }, () => [randomString() || "k", randomString()])),
          nested: random(2) ? { string: randomString() } : undefined,
        };
        serializer.write(nestingWidget, data);
        const xml = serializer.flush() as string;
        serializer2.write(nestingWidget, data);
        const bytes = serializer2.flush() as Uint8Array;
        const expected = v1.read(nestingWidget, xml);
        expect(v2.read(nestingWidget, xml), xml).toEqual(expected);
        expect(v2.read(nestingWidget, bytes), xml).toEqual(expected);
      }
    });
  });
});

describe("XmlShapeDeserializer2 and XmlShapeDeserializer2.browser lockstep", () => {
  const outcome = (read: () => unknown) => {
    try {
      return { value: read() };
    } catch (e: any) {
      return { error: e?.name };
    }
  };

  for (const [name, schema, xml] of cases) {
    it(name, () => {
      expect(outcome(() => browser.read(schema, xml))).toEqual(outcome(() => node.read(schema, xml)));
      expect(outcome(() => browser.read(schema, encode(xml)))).toEqual(outcome(() => node.read(schema, encode(xml))));
      expect(outcome(() => browser.read(15, xml))).toEqual(outcome(() => node.read(15, xml)));
    });
  }

  it("reads the key parameter the same way", () => {
    const xml = `<Response><Result><string>a</string></Result><Other/></Response>`;
    expect(browser.read(nestingWidget, xml, "Result")).toEqual(node.read(nestingWidget, xml, "Result"));
  });
});
