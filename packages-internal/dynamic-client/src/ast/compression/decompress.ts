import type { SmithyAst } from "../types";
import type { CompactLiteral, CompactShapes, CompactSmithyAst, CompactString } from "./format";
import { FIRST_REFERENCE, group, keyContext, NEW_ARRAY, NEW_LITERAL, NEW_STRING, ROOT, valueContext } from "./format";

/**
 * Converts the compact form back into a Smithy JSON AST.
 *
 * @param compact - the compact form.
 *
 * @returns the expanded Smithy JSON AST. Repeated subtrees decode to
 *   separate objects.
 *
 * @public
 */
export function decompressSmithyAst(compact: CompactSmithyAst): SmithyAst {
  return { ...compact, shapes: decompressShapes(compact.shapes) as unknown as SmithyAst["shapes"] };
}

/**
 * @internal
 */
type Json = string | CompactLiteral | Json[] | { [key: string]: Json };

/**
 * @internal
 */
interface Group {
  tokens: number[];
  token: number;
  strings: string[];
  string: number;
  literals: CompactLiteral[];
  literal: number;
  values: Json[];
}

/**
 * @internal
 */
function decompressShapes([tokens, strings, literals]: CompactShapes): Json {
  const groups = new Map<string, Group>();
  const groupOf = (context: string): Group => {
    const name = group(context);
    let g = groups.get(name);
    if (!g) {
      g = {
        tokens: own(tokens, name) ?? [],
        token: 0,
        strings: expandStrings(own(strings, name) ?? []),
        string: 0,
        literals: own(literals, name) ?? [],
        literal: 0,
        values: [],
      };
      groups.set(name, g);
    }
    return g;
  };

  const read = (context: string, elementContext?: string): Json => {
    const g = groupOf(context);
    const token = g.tokens[g.token++];
    if (token >= FIRST_REFERENCE) {
      return copy(g.values[token - FIRST_REFERENCE]);
    }
    // The value's number is taken before its children take theirs.
    const slot = g.values.push(null) - 1;
    let value: Json;
    if (token === NEW_STRING) {
      value = g.strings[g.string++];
    } else if (token === NEW_LITERAL) {
      value = g.literals[g.literal++];
    } else if (token === NEW_ARRAY) {
      const length = g.tokens[g.token++];
      const array: Json[] = [];
      for (let i = 0; i < length; ++i) {
        array.push(read(elementContext ?? context + "[]"));
      }
      value = array;
    } else {
      const keys = read(context + "{}", keyContext(context)) as string[];
      const object: Record<string, Json> = {};
      for (const key of keys) {
        const member = read(valueContext(context, key));
        // CAUTION: assigning "__proto__" would replace the prototype.
        if (key === "__proto__") {
          Object.defineProperty(object, key, { value: member, enumerable: true, writable: true, configurable: true });
        } else {
          object[key] = member;
        }
      }
      value = object;
    }
    g.values[slot] = value;
    return value;
  };

  return read(ROOT);
}

/**
 * @internal
 */
function own<T>(record: Record<string, T>, key: string): T | undefined {
  // CAUTION: group names come from model keys, which may name Object.prototype members.
  return Object.prototype.hasOwnProperty.call(record, key) ? record[key] : undefined;
}

/**
 * @internal
 */
function expandStrings(compact: CompactString[]): string[] {
  const out: string[] = [];
  for (const entry of compact) {
    out.push(typeof entry === "string" ? entry : out[out.length - 1].slice(0, entry[0]) + entry[1]);
  }
  return out;
}

/**
 * @internal
 */
function copy(value: Json): Json {
  if (value === null || typeof value !== "object") {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(copy);
  }
  const out: Record<string, Json> = {};
  for (const key of Object.keys(value)) {
    if (key === "__proto__") {
      Object.defineProperty(out, key, {
        value: copy(value[key]),
        enumerable: true,
        writable: true,
        configurable: true,
      });
    } else {
      out[key] = copy(value[key]);
    }
  }
  return out;
}
