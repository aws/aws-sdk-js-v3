// CBOR
export { AwsSmithyRpcV2CborProtocol } from "./cbor/AwsSmithyRpcV2CborProtocol";

// JSON
export { AwsJson1_0Protocol } from "./json/AwsJson1_0Protocol";
export { AwsJson1_1Protocol } from "./json/AwsJson1_1Protocol";
export { AwsJsonRpcProtocol } from "./json/AwsJsonRpcProtocol";
export { AwsRestJsonProtocol } from "./json/AwsRestJsonProtocol";
export { AwsSmithyRpcV2JsonProtocol } from "./json/AwsSmithyRpcV2JsonProtocol";

// The JSON codec (v1 and v2) and JSON body helpers now live in @smithy/core.
// Re-export them so this package's public surface is unchanged while the
// implementation is shared instead of duplicated.
export {
  JsonCodec,
  JsonCodec2,
  JsonShapeDeserializer,
  JsonShapeDeserializer2,
  JsonShapeSerializer,
  JsonShapeSerializer2,
  loadJsonRpcErrorCode,
  loadRestJsonErrorCode,
  parseJsonBody,
  parseJsonErrorBody,
} from "@smithy/core/protocols";
export type { JsonSettings } from "@smithy/core/protocols";

// Query
export { AwsEc2QueryProtocol } from "./query/AwsEc2QueryProtocol";
export { AwsQueryProtocol } from "./query/AwsQueryProtocol";
export type { AwsEc2QueryProtocolDeclClass } from "./query/AwsEc2QueryProtocolDeclClass";
export type { AwsEc2QueryProtocolConstructor, AwsEc2QueryProtocolOptions } from "./query/bindAwsEc2QueryProtocol";
export type { AwsQueryProtocolDeclClass } from "./query/AwsQueryProtocolDeclClass";
export type { AwsQueryProtocolConstructor, AwsQueryProtocolOptions } from "./query/bindAwsQueryProtocol";
export type { QuerySerializerSettings } from "./query/QuerySerializerSettings";
export { QueryShapeSerializer } from "./query/QueryShapeSerializer";

// XML
export { AwsRestXmlProtocol } from "./xml/AwsRestXmlProtocol";
export type { AwsRestXmlProtocolDeclClass } from "./xml/AwsRestXmlProtocolDeclClass";
export type { AwsRestXmlProtocolConstructor, AwsRestXmlProtocolOptions } from "./xml/bindAwsRestXmlProtocol";
export { XmlCodec } from "./xml/XmlCodec";
export type { XmlSettings } from "./xml/XmlCodec";
export { XmlCodec2 } from "./xml/XmlCodec2";
export { XmlShapeDeserializer } from "./xml/XmlShapeDeserializer";
export { XmlShapeDeserializer2 } from "./xml/XmlShapeDeserializer2.browser";
export { XmlShapeSerializer } from "./xml/XmlShapeSerializer";
export { XmlShapeSerializer2 } from "./xml/XmlShapeSerializer2.browser";

export { parseXmlBody, parseXmlErrorBody, loadRestXmlErrorCode } from "./xml/parseXmlBody";

// utilities
export { awsExpectUnion } from "./json/awsExpectUnion";
export { _toStr, _toBool, _toNum } from "./coercing-serializers";
