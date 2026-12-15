/**
 * The compact form of the `shapes` entry of a Smithy JSON AST.
 *
 * Values are written depth-first, each into the token stream of its group.
 * A value's group is named after the object key it sits under, with these
 * exceptions:
 *
 * - `@shapes` is the shapes map, `@shape` a shape, and `@member` a member.
 * - `@shapeId` holds the keys of the shapes map and `target` values.
 * - `@key` holds the other object keys.
 * - `<group>{}` holds the key lists of objects in `<group>`, and
 *   `<group>[]` the elements of arrays in `<group>`.
 *
 * Each group numbers the distinct values it has seen in order of first
 * appearance. A token is one of:
 *
 * - `0`: a new string, the next entry in the group's strings.
 * - `1`: a new number, boolean or null, the next entry in the group's literals.
 * - `2, n`: a new array of `n` elements.
 * - `3`: a new object, followed by its key list and then its values.
 * - `4 + i`: the group's `i`-th value.
 *
 * A group's strings are in order of first appearance, and an entry is either
 * the string or `[n, suffix]`: the first `n` UTF-16 code units of the previous
 * string followed by `suffix`.
 *
 * The tokens come before the strings and literals because that order is
 * 0.3% to 1.8% smaller after gzip on the AWS models.
 *
 * @public
 */
export type CompactShapes = [
  tokens: Record<string, number[]>,
  strings: Record<string, CompactString[]>,
  literals: Record<string, CompactLiteral[]>,
];

/**
 * A Smithy JSON AST whose `shapes` entry is in compact form.
 *
 * @public
 */
export interface CompactSmithyAst {
  smithy: string;
  metadata?: Record<string, unknown>;
  shapes: CompactShapes;
}

/**
 * @public
 */
export type CompactString = string | [prefixLength: number, suffix: string];

/**
 * @public
 */
export type CompactLiteral = number | boolean | null;

/**
 * @internal
 */
export const NEW_STRING = 0;

/**
 * @internal
 */
export const NEW_LITERAL = 1;

/**
 * @internal
 */
export const NEW_ARRAY = 2;

/**
 * @internal
 */
export const NEW_OBJECT = 3;

/**
 * @internal
 */
export const FIRST_REFERENCE = 4;

/**
 * @internal
 */
export const ROOT = "@shapes";

/**
 * @internal
 */
export function valueContext(context: string, key: string): string {
  return context === ROOT ? "@shape" : context === "members" ? "@member" : key;
}

/**
 * @internal
 */
export function keyContext(context: string): string {
  return context === ROOT ? "@shapeId" : "@key";
}

/**
 * @internal
 */
export function group(context: string): string {
  return context === "target" ? "@shapeId" : context;
}
