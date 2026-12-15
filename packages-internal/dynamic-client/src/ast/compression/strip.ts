import type { AstMember, AstShape, AstTraits, SmithyAst } from "../types";

/**
 * Options for {@link stripSmithyAst}.
 *
 * @public
 */
export interface StripSmithyAstOptions {
  /**
   * Trait shape IDs to remove from shapes and members. A `traits` object left
   * empty by this removal is also removed. Defaults to
   * {@link DEFAULT_DROPPED_TRAITS}.
   */
  dropTraits?: string[];
  /**
   * Whether to remove `smithy.rules#endpointRuleSet` from a shape that also
   * has `smithy.rules#endpointBdd`. Defaults to true.
   */
  dropEndpointRuleSetWithBdd?: boolean;
}

/**
 * Traits that a client does not read at runtime.
 *
 * @public
 */
export const DEFAULT_DROPPED_TRAITS: readonly string[] = [
  "smithy.api#documentation",
  "smithy.api#examples",
  "smithy.rules#endpointTests",
];

/**
 * @returns a copy of the AST without the traits selected by the options.
 *
 * @public
 */
export function stripSmithyAst(ast: SmithyAst, options: StripSmithyAstOptions = {}): SmithyAst {
  const drop = new Set(options.dropTraits ?? DEFAULT_DROPPED_TRAITS);
  const dropRuleSet = options.dropEndpointRuleSetWithBdd ?? true;

  const filter = <T extends { traits?: AstTraits }>(node: T): T => {
    const { traits, ...rest } = node;
    if (!traits) {
      return { ...node };
    }
    const redundantRuleSet = dropRuleSet && "smithy.rules#endpointBdd" in traits;
    const kept = Object.fromEntries(
      Object.entries(traits).filter(
        ([id]) => !drop.has(id) && !(redundantRuleSet && id === "smithy.rules#endpointRuleSet")
      )
    );
    return (Object.keys(kept).length ? { ...rest, traits: kept } : rest) as T;
  };

  const shapes: Record<string, AstShape> = {};
  for (const [id, shape] of Object.entries(ast.shapes)) {
    const copy = filter(shape);
    if (copy.members) {
      copy.members = Object.fromEntries(
        Object.entries(copy.members).map(([name, member]) => [name, filter(member as AstMember)])
      );
    }
    for (const key of ["member", "key", "value"] as const) {
      if (copy[key]) {
        copy[key] = filter(copy[key]!);
      }
    }
    shapes[id] = copy;
  }
  return { ...ast, shapes };
}
