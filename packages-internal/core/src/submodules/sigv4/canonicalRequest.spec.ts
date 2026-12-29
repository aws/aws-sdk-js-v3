import { escapeUri, HttpRequest } from "@smithy/core/protocols";
import { getCanonicalHeaders as referenceHeaders, getCanonicalQuery as referenceQuery } from "@smithy/signature-v4";
import type { HeaderBag, QueryParameterBag } from "@smithy/types";
import { describe, expect, test as it } from "vitest";

import { getCanonicalHeaders, getCanonicalPath, getCanonicalQueryString } from "./canonicalRequest";

/**
 * Each primitive is compared with the string-based reference on generated inputs. The generator is seeded, so a
 * failure is reproducible from the case number in its name.
 */
let seed = 987654321;
const random = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
const pick = <T>(list: readonly T[]): T => list[Math.floor(random() * list.length)];
const chance = (p: number) => random() < p;
const int = (max: number) => Math.floor(random() * max);

const request = (headers: HeaderBag = {}, query: QueryParameterBag = {}) =>
  new HttpRequest({ method: "GET", hostname: "h", path: "/", headers, query });

const reference = (headers: HeaderBag, unsignable?: Set<string>, signable?: Set<string>) => {
  const canonical = referenceHeaders(request(headers), unsignable, signable);
  const names = Object.keys(canonical).sort();
  return { signedHeaders: names.join(";"), block: names.map((name) => `${name}:${canonical[name]}`).join("\n") };
};

describe("getCanonicalHeaders", () => {
  const FIXED = [
    "host",
    "Host",
    "content-type",
    "Content-MD5",
    "x-amz-date",
    "x-amz-content-sha256",
    "user-agent",
    "authorization",
    "connection",
    "expect",
    "proxy-authorization",
    "sec-fetch-mode",
    "x-amzn-trace-id",
    "x-amz-meta-a",
    "X-Amz-Meta-B",
    "range",
  ];
  const VALUES = ["a", " a ", "a   b", "a\tb", "a\r\nb", "é", "", "x".repeat(70), "\t", "  ", "a\n"];

  /**
   * Names are unique after lowercasing, which keeps the call off the reference fallback for names that differ only by
   * case. Mixed case in the names themselves is still generated.
   */
  const randomHeaders = (size: number): HeaderBag => {
    const headers: HeaderBag = {};
    const lowered = new Set<string>();
    for (let i = 0; i < size; i++) {
      const base = chance(0.3) ? pick(FIXED) : `x-amz-meta-${int(size * 3)}-key`;
      const name = chance(0.3) ? base.toUpperCase() : base;
      if (!lowered.has(name.toLowerCase())) {
        lowered.add(name.toLowerCase());
        headers[name] = pick(VALUES);
      }
    }
    return headers;
  };

  it("generates sets that reach the built-in sort", () => {
    expect(Object.keys(randomHeaders(200)).length).toBeGreaterThan(64);
  });

  const SIZES = [0, 1, 2, 5, 10, 31, 32, 33, 63, 64, 65, 66, 90, 200];

  it.each(SIZES)("matches the reference on generated sets of about %i headers", (size) => {
    for (let n = 0; n < 40; n++) {
      const headers = randomHeaders(size);
      const unsignable = chance(0.3)
        ? new Set(
            Object.keys(headers)
              .filter(() => chance(0.3))
              .map((k) => k.toLowerCase())
          )
        : undefined;
      const signable = chance(0.3) ? new Set(FIXED.filter(() => chance(0.5)).map((k) => k.toLowerCase())) : undefined;
      expect(getCanonicalHeaders(request(headers), unsignable, signable), `case ${n}`).toEqual(
        reference(headers, unsignable, signable)
      );
    }
  });

  it.each(SIZES)("returns the same result on repeated calls with %i headers and fresh values", (size) => {
    for (let n = 0; n < 20; n++) {
      const headers = randomHeaders(size);
      for (let call = 0; call < 3; call++) {
        for (const name of Object.keys(headers)) {
          headers[name] = pick(VALUES);
        }
        expect(getCanonicalHeaders(request(headers)), `case ${n} call ${call}`).toEqual(reference(headers));
      }
    }
  });

  it("uses new values when the header names repeat", () => {
    const headers = { host: "a", "x-amz-date": "20200101T000000Z", "x-amz-meta-k": "one" };
    expect(getCanonicalHeaders(request(headers)).block).toContain("x-amz-meta-k:one");
    headers["x-amz-meta-k"] = "two";
    expect(getCanonicalHeaders(request(headers)).block).toContain("x-amz-meta-k:two");
  });

  it("keeps a remembered order separate for each signed set", () => {
    const headers = { host: "a", "x-amz-meta-k": "v", connection: "close" };
    expect(getCanonicalHeaders(request(headers)).signedHeaders).toEqual("host;x-amz-meta-k");
    expect(getCanonicalHeaders(request(headers), new Set(["host"])).signedHeaders).toEqual("x-amz-meta-k");
    expect(getCanonicalHeaders(request(headers), undefined, new Set(["connection"])).signedHeaders).toEqual(
      "connection;host;x-amz-meta-k"
    );
    expect(getCanonicalHeaders(request(headers)).signedHeaders).toEqual("host;x-amz-meta-k");
  });

  it("drops a header whose value becomes undefined, and adds it back when defined", () => {
    const headers: HeaderBag = { host: "a", "x-amz-meta-k": "v", "x-amz-meta-j": "w" };
    for (let i = 0; i < 2; i++) {
      expect(getCanonicalHeaders(request(headers))).toEqual(reference(headers));
    }
    const without = { ...headers, "x-amz-meta-k": undefined as unknown as string };
    expect(getCanonicalHeaders(request(without))).toEqual(reference(without));
    expect(getCanonicalHeaders(request(without))).toEqual(reference(without));
    expect(getCanonicalHeaders(request(headers))).toEqual(reference(headers));
  });

  it("stays correct when more distinct header shapes than the memory holds are cycled", () => {
    const shapes = Array.from({ length: 9 }, (_, i) => ({
      host: "h",
      ...Object.fromEntries(Array.from({ length: i + 2 }, (_, j) => [`x-amz-meta-${(j * 5 + i) % 11}`, `v${j}`])),
    }));
    for (let round = 0; round < 4; round++) {
      for (const shape of shapes) {
        expect(getCanonicalHeaders(request(shape))).toEqual(reference(shape));
      }
    }
  });

  it("falls back to the reference for names that differ only by case", () => {
    for (let i = 0; i < 2; i++) {
      const headers = { host: "h", "X-A": "1", "x-a": "2", "X-a": "3" };
      expect(getCanonicalHeaders(request(headers))).toEqual(reference(headers));
    }
  });

  it("sorts names that are prefixes of other names first", () => {
    const headers = { host: "h", "x-amz-date": "d", "x-amz-date-foo": "f", "x-amz": "z", "x-amz-": "y" };
    expect(getCanonicalHeaders(request(headers))).toEqual(reference(headers));
    expect(getCanonicalHeaders(request(headers))).toEqual(reference(headers));
  });

  it("returns an empty block when no header is signed", () => {
    expect(getCanonicalHeaders(request({ connection: "close", "user-agent": "u" }))).toEqual({
      signedHeaders: "",
      block: "",
    });
  });
});

describe("getCanonicalQueryString", () => {
  const KEYS = [
    "a",
    "b",
    "prefix",
    "x-id",
    "list-type",
    "K ey",
    "é",
    "z",
    "~",
    "a.b",
    "a+b",
    "!*()'",
    "",
    "X-Amz-Signature",
  ];
  const VALUES = ["", "1", "a b", "a/b", "é", "~", "!*()'", "a=b&c", "%41", "+", "x".repeat(40), "😀", "A-b_c.d~e"];

  const randomQuery = (size: number): QueryParameterBag => {
    const query: QueryParameterBag = {};
    for (let i = 0; i < size; i++) {
      const key = chance(0.4) ? pick(KEYS) : `p${int(size * 2)}-${pick(VALUES)}`;
      query[key] = chance(0.2) ? [pick(VALUES), pick(VALUES), pick(VALUES)] : pick(VALUES);
    }
    return query;
  };

  it.each([0, 1, 2, 5, 20, 63, 64, 65, 66, 150])(
    "matches the reference on generated queries of about %i params",
    (size) => {
      for (let n = 0; n < 40; n++) {
        const query = randomQuery(size);
        expect(getCanonicalQueryString(request({}, query)), `case ${n}`).toEqual(referenceQuery(request({}, query)));
      }
    }
  );

  it("omits the signature parameter in any case", () => {
    const query = { "X-Amz-Signature": "s", "x-amz-signature": "t", a: "1" };
    expect(getCanonicalQueryString(request({}, query))).toEqual("a=1");
  });

  it("handles a __proto__ key like the reference", () => {
    const query = JSON.parse('{"__proto__":"x","a":"1"}');
    expect(getCanonicalQueryString(request({}, query))).toEqual(referenceQuery(request({}, query)));
  });

  it("sorts after encoding", () => {
    const query = { "a b": "1", "a-b": "2", "a~b": "3", "a%b": "4" };
    expect(getCanonicalQueryString(request({}, query))).toEqual(referenceQuery(request({}, query)));
  });

  it("returns an empty string for a request without a query", () => {
    expect(getCanonicalQueryString({ ...request(), query: undefined } as never)).toEqual("");
  });
});

describe("getCanonicalPath", () => {
  /**
   * The normalization and double encoding that SignatureV4Base applies to non-S3 paths.
   */
  const referencePath = (path: string): string => {
    const segments: string[] = [];
    for (const segment of path.split("/")) {
      if (segment?.length === 0 || segment === ".") {
        continue;
      }
      if (segment === "..") {
        segments.pop();
      } else {
        segments.push(segment);
      }
    }
    const normalized = `${path?.startsWith("/") ? "/" : ""}${segments.join("/")}${
      segments.length > 0 && path?.endsWith("/") ? "/" : ""
    }`;
    return escapeUri(normalized).replace(/%2F/g, "/");
  };

  const SEGMENTS = [
    "a",
    "b",
    "key.txt",
    ".",
    "..",
    "",
    "...",
    ".a",
    "a.",
    "é",
    "a b",
    "a%2Fb",
    "a+b",
    "!*()'",
    "~",
    "😀",
    "-_",
  ];

  it("matches the reference on generated paths", () => {
    for (let n = 0; n < 2000; n++) {
      const path =
        (chance(0.9) ? "/" : "") +
        Array.from({ length: int(7) }, () => pick(SEGMENTS)).join("/") +
        (chance(0.2) ? "/" : "");
      expect(getCanonicalPath(path, true), JSON.stringify(path)).toEqual(referencePath(path));
    }
  });

  it("returns the path unchanged when escaping is off", () => {
    for (const path of ["/a b/../c//d", "/é", "/a%2Fb", "/"]) {
      expect(getCanonicalPath(path, false)).toEqual(path);
    }
  });

  it.each(["/a/./b", "/a/../b", "/a//b", "//", "/.", "/..", "/a/.", "/a/..", "/a/b/..", "/./", "/../"])(
    "normalizes %s",
    (path) => {
      expect(getCanonicalPath(path, true)).toEqual(referencePath(path));
    }
  );
});
