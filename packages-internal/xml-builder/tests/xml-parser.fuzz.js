// @ts-check
/**
 * Coverage-guided fuzz target for the XML parser using Jazzer.js (libFuzzer).
 *
 * Run: npx jazzer packages-internal/xml-builder/tests/xml-parser.fuzz.js corpus --sync -i xml-parser
 */
const { FuzzedDataProvider } = require("@jazzer.js/core");

/** @type {import('../src/xml-parser')['parseXML']} */
let parseXML;
try {
  parseXML = require("../dist-cjs/index").parseXML;
} catch {
  parseXML = require("../src/xml-parser").parseXML;
}

const { XmlCodec2 } = require("@aws-sdk/core/protocols");

const codec2 = new XmlCodec2({
  httpBindings: false,
  serviceNamespace: "ns",
  timestampFormat: { default: 5, useTrait: true },
  xmlNamespace: "ns",
});
const deserializer2 = codec2.createDeserializer();

const schema = [
  3,
  "ns",
  "Root",
  0,
  ["id", "name", "count", "flag", "items", "flat", "child"],
  [
    [0, { xmlAttribute: 1 }],
    0,
    1,
    2,
    [1, "ns", "Items", 0, 0],
    [[1, "ns", "Flat", 0, 0], { xmlFlattened: 1 }],
    [3, "ns", "Child", 0, ["a", "b"], [0, 1]],
  ],
];

const isParseError = (e) => e instanceof Error && /XML parse error/.test(e.message);

/** Reads must either succeed or throw the documented parse error. */
function readCodec2(bytes) {
  for (const target of [15, schema]) {
    try {
      deserializer2.read(target, bytes);
    } catch (e) {
      if (!isParseError(e)) {
        throw e;
      }
    }
  }
}

/** Text XML 1.0 can carry and whitespace trimming leaves intact, so a round trip must be lossless. */
const xmlText = (s) => s.replace(/[^\u0020-\ud7ff\ue000-\ufffd]/g, "").trim();

function roundTrip(provider) {
  const name = xmlText(provider.consumeString(20, "utf-8"));
  const id = xmlText(provider.consumeString(10, "utf-8"));
  const flat = [xmlText(provider.consumeString(8, "utf-8")), xmlText(provider.consumeString(8, "utf-8"))];
  const input = { id, name, count: provider.consumeIntegralInRange(-1000000, 1000000), flat };
  const serializer2 = codec2.createSerializer();
  serializer2.write(schema, input);
  const xml = serializer2.flush();
  const out = deserializer2.read(schema, xml);
  const expected = { id, name, count: input.count, flat };
  for (const key of Object.keys(expected)) {
    if (JSON.stringify(out[key]) !== JSON.stringify(expected[key])) {
      throw new Error(
        `XmlCodec2 round trip mismatch on ${key}: ${JSON.stringify(out[key])} vs ${JSON.stringify(expected[key])}`
      );
    }
  }
}

/**
 * @param {Buffer} data
 */
module.exports.fuzz = function (data) {
  const provider = new FuzzedDataProvider(data);
  readCodec2(new Uint8Array(data));

  if (provider.consumeBoolean()) {
    roundTrip(provider);
    return;
  }

  // Mode 0: raw buffer as XML string
  // Mode 1: structured — build semi-valid XML from fuzz data
  const mode = provider.consumeIntegralInRange(0, 1);

  if (mode === 0) {
    const input = provider.consumeRemainingAsString();
    try {
      parseXML(input);
    } catch (e) {
      if (!(e instanceof Error) || !e.message.includes("@aws-sdk XML parse error")) {
        throw e; // unexpected error type = real bug
      }
    }
  } else {
    // Build structured XML to get deeper into parser logic
    const tag = provider.consumeString(10, "utf-8").replace(/[^a-zA-Z]/g, "") || "a";
    const attrs = provider.consumeBoolean()
      ? ` ${provider.consumeString(5, "utf-8").replace(/[^a-zA-Z]/g, "") || "x"}="${provider
          .consumeString(10, "utf-8")
          .replace(/"/g, "&quot;")}"`
      : "";
    const content = provider.consumeRemainingAsString();
    const xml = `<${tag}${attrs}>${content}</${tag}>`;

    try {
      parseXML(xml);
    } catch (e) {
      if (!(e instanceof Error) || !e.message.includes("@aws-sdk XML parse error")) {
        throw e;
      }
    }
  }
};
