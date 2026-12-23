import type { NormalizedSchema } from "@smithy/core/schema";
import { hasOwn } from "@smithy/core/serde";

/**
 * @internal
 */
export const XMLNS = "xmlns";

/**
 * @internal
 */
export const ELEMENT_NAME = /^[A-Za-z_][A-Za-z0-9_.:-]*$/;

const LONE_SURROGATE = "[\\ud800-\\udbff](?![\\udc00-\\udfff])|(?<![\\ud800-\\udbff])[\\udc00-\\udfff]";
const ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
  "\r": "&#x0D;",
  "\n": "&#x0A;",
  "\x85": "&#x85;",
  "\u2028": "&#x2028;",
};

const escapeWith = (source: string) => {
  const test = new RegExp(source);
  const replace = new RegExp(source, "g");
  return (s: string): string => (test.test(s) ? s.replace(replace, (c) => ESCAPES[c] ?? "\ufffd") : s);
};

/**
 * @internal
 */
export const escapeText = escapeWith(`[&<>"'\\r\\n\\x85\\u2028]|${LONE_SURROGATE}`);

/**
 * @internal
 */
export const escapeAttribute = escapeWith(`[&<>"]|${LONE_SURROGATE}`);

/**
 * @internal
 */
export const wrap = (open: string, body: string, name: string): string =>
  body ? `${open}>${body}</${name}>` : open + "/>";

/**
 * @internal
 */
export const structName = (ns: NormalizedSchema): string => {
  const traits = ns.getMergedTraits();
  return ns.isMemberSchema() && !traits.httpPayload
    ? (ns.getMemberTraits().xmlName ?? ns.getMemberName())
    : (traits.xmlName ?? ns.getName()!);
};

/**
 * Applies to unions only, where one own key means the object holds just an unknown member.
 *
 * @internal
 */
export const hasSingleOwnKey = (object: object): boolean => {
  let count = 0;
  for (const k in object) {
    if (hasOwn(object, k) && ++count > 1) {
      return false;
    }
  }
  return count === 1;
};

/**
 * @internal
 */
export const namespaceOf = (
  ns: NormalizedSchema
): [uri: string | undefined, attribute: string | undefined, declaration: string] => {
  const [prefix, uri] = ns.getMergedTraits().xmlNamespace ?? [];
  if (!uri) {
    return [undefined, undefined, ""];
  }
  const attribute = prefix ? `xmlns:${prefix}` : XMLNS;
  return [uri, attribute, ` ${attribute}="${escapeAttribute(uri)}"`];
};
