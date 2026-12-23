import { describe, expect, test as it } from "vitest";

import { AwsEc2QueryProtocol, AwsQueryProtocol, AwsRestXmlProtocol, XmlCodec2, XmlShapeDeserializer2 } from "./index";

describe("protocol codecs", () => {
  const defaultNamespace = "ns";

  it("uses XmlCodec2 for restXml", () => {
    expect(new AwsRestXmlProtocol({ defaultNamespace, xmlNamespace: "urn:x" }).getPayloadCodec()).toBeInstanceOf(
      XmlCodec2
    );
  });

  it("uses XmlShapeDeserializer2 for query protocols", () => {
    const options = { defaultNamespace, xmlNamespace: "urn:x", version: "1" };
    for (const Protocol of [AwsQueryProtocol, AwsEc2QueryProtocol]) {
      expect((new Protocol(options) as any).deserializer).toBeInstanceOf(XmlShapeDeserializer2);
    }
  });
});
