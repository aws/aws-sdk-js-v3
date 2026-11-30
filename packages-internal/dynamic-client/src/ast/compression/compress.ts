import type { SmithyAst } from "../types";
import type { CompactLiteral, CompactShapes, CompactSmithyAst, CompactString } from "./format";
import { stripSmithyAst, type StripSmithyAstOptions } from "./strip";
import {
  FIRST_REFERENCE,
  group,
  keyContext,
  NEW_ARRAY,
  NEW_LITERAL,
  NEW_OBJECT,
  NEW_STRING,
  ROOT,
  valueContext,
} from "./format";

/**
 * Options for {@link compressSmithyAst}. The AST is first stripped with
 * {@link stripSmithyAst}.
 *
 * @public
 */
export type CompressSmithyAstOptions = StripSmithyAstOptions;

/**
 * Converts a Smithy JSON AST into the compact form, after removing the traits
 * selected by the options. Fields other than `shapes` are copied as-is.
 *
 * @param ast - the expanded Smithy JSON AST.
 * @param options - compression options.
 *
 * @returns the compact form.
 *
 * @public
 */
export function compressSmithyAst(ast: SmithyAst, options: CompressSmithyAstOptions = {}): CompactSmithyAst {
  const stripped = stripSmithyAst(ast, options);
  return { ...stripped, shapes: compressShapes(stripped.shapes as unknown as Json) };
}

/**
 * @internal
 */
type Json = string | CompactLiteral | Json[] | { [key: string]: Json };

/**
 * @internal
 */
function compressShapes(shapes: Json): CompactShapes {
  const ids = new StructuralIds();
  // CAUTION: group names come from model keys, which may be "__proto__".
  const tokens: Record<string, number[]> = Object.create(null);
  const strings: Record<string, string[]> = Object.create(null);
  const literals: Record<string, CompactLiteral[]> = Object.create(null);
  const seen = new Map<string, Map<number, number>>();

  const write = (value: Json, context: string, id: number, elementContext?: string): void => {
    const name = group(context);
    const out = (tokens[name] ??= []);
    const values = seen.get(name) ?? seen.set(name, new Map()).get(name)!;
    const previous = values.get(id);
    if (previous !== undefined) {
      out.push(FIRST_REFERENCE + previous);
      return;
    }
    values.set(id, values.size);
    if (typeof value === "string") {
      out.push(NEW_STRING);
      (strings[name] ??= []).push(value);
    } else if (value === null || typeof value !== "object") {
      out.push(NEW_LITERAL);
      (literals[name] ??= []).push(value);
    } else if (Array.isArray(value)) {
      out.push(NEW_ARRAY, value.length);
      for (const element of value) {
        write(element, elementContext ?? context + "[]", ids.of(element));
      }
    } else {
      out.push(NEW_OBJECT);
      const keys = Object.keys(value);
      write(keys, context + "{}", ids.keysOf(value), keyContext(context));
      for (const key of keys) {
        write(value[key], valueContext(context, key), ids.of(value[key]));
      }
    }
  };

  ids.assign(shapes);
  write(shapes, ROOT, ids.of(shapes));
  return [tokens, Object.fromEntries(Object.entries(strings).map(([name, list]) => [name, frontCode(list)])), literals];
}

/**
 * Numbers structurally identical values with the same id.
 *
 * @internal
 */
class StructuralIds {
  private readonly ids = new Map<string, number>();
  private readonly objectIds = new Map<object, number>();
  private readonly keyListIds = new Map<object, number>();

  public assign(value: Json): number {
    if (value === null || typeof value !== "object") {
      return this.of(value);
    }
    if (Array.isArray(value)) {
      const id = this.id("a" + value.map((element) => this.assign(element)).join(","));
      this.objectIds.set(value, id);
      return id;
    }
    const keys = Object.keys(value);
    const keyList = this.id("a" + keys.map((key) => this.of(key)).join(","));
    const id = this.id("o" + keyList + ":" + keys.map((key) => this.assign(value[key])).join(","));
    this.keyListIds.set(value, keyList);
    this.objectIds.set(value, id);
    return id;
  }

  public of(value: Json): number {
    if (typeof value === "string") {
      return this.id("s" + value);
    }
    if (value === null || typeof value !== "object") {
      return this.id("l" + String(value));
    }
    return this.objectIds.get(value)!;
  }

  public keysOf(value: object): number {
    return this.keyListIds.get(value)!;
  }

  private id(hash: string): number {
    let id = this.ids.get(hash);
    if (id === undefined) {
      id = this.ids.size;
      this.ids.set(hash, id);
    }
    return id;
  }
}

/**
 * @returns the strings, each replaced by `[n, suffix]` when that is shorter in
 *   JSON.
 *
 * @internal
 */
function frontCode(list: string[]): CompactString[] {
  return list.map((value, i) => {
    const previous = list[i - 1] ?? "";
    let n = 0;
    while (n < value.length && value[n] === previous[n]) {
      ++n;
    }
    const suffix = value.slice(n);
    return String(n).length + 3 + JSON.stringify(suffix).length < JSON.stringify(value).length ? [n, suffix] : value;
  });
}
