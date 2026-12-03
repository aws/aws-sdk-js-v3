import type { ClientProtocolCtor, ProtocolCandidate } from "./types";

/**
 * Candidate protocols in default caller preference order. Shape IDs are
 * declared here so that selection does not import the protocol constructors.
 * Each protocol module re-exports one class, so that bundlers place only the
 * selected protocol in the chunk a client loads.
 *
 * @internal
 */
export const defaultProtocolCandidates: ProtocolCandidate[] = [
  {
    shapeId: "smithy.protocols#rpcv2Cbor",
    load: async () => (await import("./aws/AwsSmithyRpcV2CborProtocol.js")).Protocol as ClientProtocolCtor,
  },
  {
    shapeId: "aws.protocols#ec2Query",
    load: async () => (await import("./aws/AwsEc2QueryProtocol.js")).Protocol as ClientProtocolCtor,
  },
  {
    shapeId: "aws.protocols#awsQuery",
    load: async () => (await import("./aws/AwsQueryProtocol.js")).Protocol as ClientProtocolCtor,
  },
  {
    shapeId: "aws.protocols#restXml",
    load: async () => (await import("./aws/AwsRestXmlProtocol.js")).Protocol as ClientProtocolCtor,
  },
  {
    shapeId: "aws.protocols#restJson1",
    load: async () => (await import("./aws/AwsRestJsonProtocol.js")).Protocol as ClientProtocolCtor,
  },
  {
    shapeId: "aws.protocols#awsJson1_0",
    load: async () => (await import("./aws/AwsJson1_0Protocol.js")).Protocol as ClientProtocolCtor,
  },
  {
    shapeId: "aws.protocols#awsJson1_1",
    load: async () => (await import("./aws/AwsJson1_1Protocol.js")).Protocol as ClientProtocolCtor,
  },
];

/**
 * `AddS3Config` replaces the restXml protocol of S3.
 *
 * @internal
 */
const s3RestXml: ProtocolCandidate = {
  shapeId: "aws.protocols#restXml",
  load: async () => {
    const { S3RestXmlProtocol } = await import("@aws-sdk/middleware-sdk-s3/s3");
    return S3RestXmlProtocol as unknown as ClientProtocolCtor;
  },
};

/**
 * @returns the default candidates with service-specific protocol replacements.
 *
 * @internal
 */
export function defaultProtocolCandidatesFor(sdkId: string): ProtocolCandidate[] {
  if (sdkId === "S3") {
    return defaultProtocolCandidates.map((candidate) =>
      candidate.shapeId === s3RestXml.shapeId ? s3RestXml : candidate
    );
  }
  return defaultProtocolCandidates;
}
