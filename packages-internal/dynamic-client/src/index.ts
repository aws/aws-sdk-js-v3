export {
  createDynamicClient,
  type DynamicClientExports,
  type DynamicClientOptions,
  type ClientProtocolCtor,
} from "./createDynamicClient";
export type { SmithyAst, AstShape, AstMember, AstReference, AstTraits, ShapeType } from "./ast/types";
export { compressSmithyAst, type CompressSmithyAstOptions } from "./ast/compression/compress";
export { decompressSmithyAst } from "./ast/compression/decompress";
export { DEFAULT_DROPPED_TRAITS, stripSmithyAst, type StripSmithyAstOptions } from "./ast/compression/strip";
export type { CompactLiteral, CompactShapes, CompactSmithyAst, CompactString } from "./ast/compression/format";
export type {
  DynamicAggregatedClientConstructor,
  DynamicAggregatedClientInstance,
  DynamicClientConstructor,
  DynamicClientInstance,
} from "./client/buildClient";
