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
  const names: string[] = [];
  const values: string[] = [];
  for (const name of Object.keys(headers)) {
    const raw = headers[name];
    if (raw == undefined) {
      continue;
    }
    const lower = name.toLowerCase();
    if (
      (ALWAYS_UNSIGNABLE_HEADERS.has(lower) ||
        unsignableHeaders?.has(lower) ||
        lower.startsWith("proxy-") ||
        lower.startsWith("sec-")) &&
      !signableHeaders?.has(lower)
    ) {
      continue;
    }
    const value = NEEDS_NORMALIZING.test(raw)
      ? raw
          .replace(/[\r\n]/g, " ")
          .replace(/[ \t]+/g, " ")
          .replace(/^ | $/g, "")
      : raw;
    let i = names.length;
    while (i > 0 && names[i - 1] > lower) {
      i--;
    }
    if (i > 0 && names[i - 1] === lower) {
      // CAUTION: names that differ only by case resolve by sorted original-name order in the reference.
      return fromReference(request, unsignableHeaders, signableHeaders);
    }
    names.push(lower);
    values.push(value);
    for (let j = names.length - 1; j > i; j--) {
      names[j] = names[j - 1];
      values[j] = values[j - 1];
    }
    names[i] = lower;
    values[i] = value;
  }
  let signedHeaders = "";
  let block = "";
  for (let i = 0; i < names.length; i++) {
    if (i > 0) {
      signedHeaders += ";";
      block += "\n";
    }
    signedHeaders += names[i];
    block += names[i] + ":" + values[i];
  }
  return { signedHeaders, block };
};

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
  const keys: string[] = [];
  const parts: string[] = [];
  for (const key of Object.keys(query)) {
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
      // CAUTION: keys that collide after escaping are resolved by the reference.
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
