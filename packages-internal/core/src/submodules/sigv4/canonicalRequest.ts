import { escapeUri, HttpRequest } from "@smithy/core/protocols";
import { getCanonicalHeaders as getCanonicalHeadersReference, getCanonicalQuery } from "@smithy/signature-v4";
import type { HeaderBag, HttpRequest as IHttpRequest, QueryParameterBag } from "@smithy/types";

/**
 * @internal
 */
export const SHA256_HEADER = "x-amz-content-sha256";

const ALWAYS_UNSIGNABLE_HEADERS = new Set([
  "authorization",
  "cache-control",
  "connection",
  "expect",
  "from",
  "keep-alive",
  "max-forwards",
  "pragma",
  "referer",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "user-agent",
  "x-amzn-trace-id",
]);

const GENERATED_HEADERS = new Set(["authorization", "x-amz-date", "date"]);
const NEEDS_NORMALIZING = /[\r\n\t]| {2}|^ | $/;
const SAFE_PATH = /^[A-Za-z0-9\-._~/]*$/;
const SIGNATURE_PARAM = "x-amz-signature";
const UNRESERVED = /^[A-Za-z0-9\-._~]*$/;
const NEEDS_HEX_ENCODING = /[!'()*]/;
const DOT_SEGMENT = /(?:^|\/)\.\.?(?:\/|$)/;
const MAX_INSERTION_SORTED = 64;
const REMEMBERED_ORDERS = 4;

/**
 * Clones the request without the headers the signer generates.
 *
 * @internal
 */
export const prepareRequest = (request: IHttpRequest): HttpRequest => {
  const source = request.headers;
  const headers: HeaderBag = {};
  if (source) {
    for (const name of Object.keys(source)) {
      if (!isGeneratedHeader(name)) {
        headers[name] = source[name];
      }
    }
  }
  const cloned = new HttpRequest(request);
  cloned.headers = headers;
  cloned.query = cloneQuery(request.query);
  return cloned;
};

/**
 * @internal
 */
export const isGeneratedHeader = (name: string): boolean => {
  const length = name.length;
  if (length !== 4 && length !== 10 && length !== 13) {
    return false;
  }
  return GENERATED_HEADERS.has(name.toLowerCase());
};

/**
 * @internal
 */
export const isPayloadHashHeader = (name: string): boolean => {
  return name.length === SHA256_HEADER.length && name.toLowerCase() === SHA256_HEADER;
};

/**
 * @internal
 */
export const cloneQuery = (query: QueryParameterBag | undefined): QueryParameterBag => {
  const cloned: QueryParameterBag = {};
  if (query) {
    for (const key of Object.keys(query)) {
      const value = query[key];
      cloned[key] = Array.isArray(value) ? [...value] : value;
    }
  }
  return cloned;
};

/**
 * @internal
 */
export interface CanonicalHeaders {
  signedHeaders: string;
  block: string;
}

/**
 * Computes the canonical header block and the signed header list.
 *
 * @internal
 */
export const getCanonicalHeaders = (
  request: IHttpRequest,
  unsignableHeaders?: Set<string>,
  signableHeaders?: Set<string>
): CanonicalHeaders => {
  const { headers } = request;
  const keys = Object.keys(headers);
  // The signed set depends on the two sets, so only a call without them reuses a remembered order.
  const remembering = !unsignableHeaders && !signableHeaders;
  if (remembering) {
    const entry = findRememberedOrder(keys);
    const block = entry && buildRememberedBlock(entry, headers, keys);
    if (block !== undefined) {
      return { signedHeaders: entry!.signedHeaders, block };
    }
  }

  let names: string[] = [];
  let values: string[] = [];
  let positions: number[] = [];
  let complete = true;
  for (let i = 0; i < keys.length; i++) {
    const raw = headers[keys[i]];
    if (raw == undefined) {
      complete = false;
      continue;
    }
    const lower = keys[i].toLowerCase();
    if (
      (ALWAYS_UNSIGNABLE_HEADERS.has(lower) ||
        unsignableHeaders?.has(lower) ||
        lower.startsWith("proxy-") ||
        lower.startsWith("sec-")) &&
      !signableHeaders?.has(lower)
    ) {
      continue;
    }
    names.push(lower);
    values.push(normalizeValue(raw));
    positions.push(i);
  }

  const count = names.length;
  if (count <= MAX_INSERTION_SORTED) {
    for (let i = 1; i < count; i++) {
      const name = names[i];
      const value = values[i];
      const position = positions[i];
      let j = i - 1;
      while (j >= 0 && names[j] > name) {
        names[j + 1] = names[j];
        values[j + 1] = values[j];
        positions[j + 1] = positions[j];
        j--;
      }
      names[j + 1] = name;
      values[j + 1] = value;
      positions[j + 1] = position;
    }
  } else {
    // Insertion sort is quadratic, which a large metadata map reaches.
    const order = Array.from({ length: count }, (_, i) => i).sort((a, b) =>
      names[a] < names[b] ? -1 : names[a] > names[b] ? 1 : 0
    );
    names = order.map((i) => names[i]);
    values = order.map((i) => values[i]);
    positions = order.map((i) => positions[i]);
  }
  for (let i = 1; i < count; i++) {
    if (names[i - 1] === names[i]) {
      // Names that differ only by case resolve by sorted original-name order in the reference.
      return fromReference(request, unsignableHeaders, signableHeaders);
    }
  }

  let signedHeaders = "";
  let block = "";
  for (let i = 0; i < count; i++) {
    if (i > 0) {
      signedHeaders += ";";
      block += "\n";
    }
    signedHeaders += names[i];
    block += names[i] + ":" + values[i];
  }
  if (remembering && complete && count > 0) {
    rememberOrder({ keys, positions, names, signedHeaders });
  }
  return { signedHeaders, block };
};

interface RememberedOrder {
  keys: string[];
  positions: number[];
  names: string[];
  signedHeaders: string;
}

/**
 * Generated clients send the same header names in the same order, so the last few orders are kept.
 * An entry holds names and positions only, never values.
 */
const remembered: RememberedOrder[] = [];

const findRememberedOrder = (keys: string[]): RememberedOrder | undefined => {
  for (let e = 0; e < remembered.length; e++) {
    const entry = remembered[e];
    if (entry.keys.length !== keys.length) {
      continue;
    }
    let same = true;
    for (let i = 0; i < keys.length; i++) {
      if (entry.keys[i] !== keys[i]) {
        same = false;
        break;
      }
    }
    if (same) {
      return entry;
    }
  }
  return undefined;
};

const buildRememberedBlock = (entry: RememberedOrder, headers: HeaderBag, keys: string[]): string | undefined => {
  let block = "";
  for (let i = 0; i < entry.names.length; i++) {
    const raw = headers[keys[entry.positions[i]]];
    if (raw == undefined) {
      return undefined;
    }
    block += (i > 0 ? "\n" : "") + entry.names[i] + ":" + normalizeValue(raw);
  }
  return block;
};

const rememberOrder = (entry: RememberedOrder): void => {
  if (remembered.length >= REMEMBERED_ORDERS) {
    remembered.pop();
  }
  remembered.unshift(entry);
};

const normalizeValue = (raw: string): string =>
  NEEDS_NORMALIZING.test(raw)
    ? raw
        .replace(/[\r\n]/g, " ")
        .replace(/[ \t]+/g, " ")
        .replace(/^ | $/g, "")
    : raw;

const fromReference = (
  request: IHttpRequest,
  unsignableHeaders?: Set<string>,
  signableHeaders?: Set<string>
): CanonicalHeaders => {
  const canonical = getCanonicalHeadersReference(request, unsignableHeaders, signableHeaders);
  const names = Object.keys(canonical).sort();
  return { signedHeaders: names.join(";"), block: names.map((name) => `${name}:${canonical[name]}`).join("\n") };
};

/**
 * Computes the canonical query string, excluding any signature parameter.
 *
 * @internal
 */
export const getCanonicalQueryString = (request: IHttpRequest): string => {
  const query = request.query;
  if (!query) {
    return "";
  }
  const queryNames = Object.keys(query);
  if (queryNames.length > MAX_INSERTION_SORTED) {
    return getCanonicalQuery(request);
  }
  const keys: string[] = [];
  const parts: string[] = [];
  for (const key of queryNames) {
    if (key.length === SIGNATURE_PARAM.length && key.toLowerCase() === SIGNATURE_PARAM) {
      continue;
    }
    const encodedKey = escape(key);
    if (encodedKey === "__proto__") {
      return getCanonicalQuery(request);
    }
    const value = query[key];
    let part: string;
    if (typeof value === "string") {
      part = `${encodedKey}=${escape(value)}`;
    } else if (Array.isArray(value) && value.length > 0) {
      part = value
        .map((v) => `${encodedKey}=${escape(v)}`)
        .sort()
        .join("&");
    } else {
      continue;
    }
    let i = keys.length;
    while (i > 0 && keys[i - 1] > encodedKey) {
      i--;
    }
    if (i > 0 && keys[i - 1] === encodedKey) {
      // Keys that collide after escaping are resolved by the reference.
      return getCanonicalQuery(request);
    }
    keys.push(encodedKey);
    parts.push(part);
    for (let j = keys.length - 1; j > i; j--) {
      keys[j] = keys[j - 1];
      parts[j] = parts[j - 1];
    }
    keys[i] = encodedKey;
    parts[i] = part;
  }
  return parts.join("&");
};

const escape = (value: string): string => {
  if (UNRESERVED.test(value)) {
    return value;
  }
  const encoded = encodeURIComponent(value);
  return NEEDS_HEX_ENCODING.test(encoded) ? escapeUri(value) : encoded;
};

/**
 * Computes the canonical path, normalizing and escaping it when `uriEscapePath` is set.
 *
 * @internal
 */
export const getCanonicalPath = (path: string, uriEscapePath: boolean): string => {
  if (!uriEscapePath) {
    return path;
  }
  if (SAFE_PATH.test(path) && !path.includes("//") && !DOT_SEGMENT.test(path)) {
    return path;
  }
  const segments: string[] = [];
  for (const segment of path.split("/")) {
    if (segment.length === 0 || segment === ".") {
      continue;
    }
    if (segment === "..") {
      segments.pop();
    } else {
      segments.push(segment);
    }
  }
  const normalized = `${path.startsWith("/") ? "/" : ""}${segments.join("/")}${segments.length > 0 && path.endsWith("/") ? "/" : ""}`;
  return escapeUri(normalized).replace(/%2F/g, "/");
};
