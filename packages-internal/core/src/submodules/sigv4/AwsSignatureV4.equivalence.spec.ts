import { Sha256 } from "@smithy/core/checksum";
import { HttpRequest } from "@smithy/core/protocols";
import type { AwsCredentialIdentity, HeaderBag, HttpRequest as IHttpRequest, QueryParameterBag } from "@smithy/types";
import { Readable } from "node:stream";
import { SignatureV4 } from "@smithy/signature-v4";
import { describe, expect, test as it } from "vitest";

import { AwsSignatureV4 as NodeAwsSignatureV4 } from "./index";
import { AwsSignatureV4 as BrowserAwsSignatureV4 } from "./index.browser";

/**
 * Compares AwsSignatureV4 with SignatureV4 on generated requests. The generator is seeded, so a
 * failure is reproducible from the case number in its name.
 */
describe.each([
  ["node", NodeAwsSignatureV4],
  ["browser", BrowserAwsSignatureV4],
] as const)("AwsSignatureV4 equivalence with SignatureV4 on generated requests (%s)", (_, AwsSignatureV4) => {
  const CASES = 400;

  const METHODS = ["GET", "PUT", "POST", "HEAD", "DELETE"];
  const PATHS = [
    "/",
    "/a",
    "/a/b/c",
    "/a b/c",
    "/ü/é",
    "/a%2Fb",
    "/a/../b",
    "/a//b",
    "/./a",
    "/~tilde/!*()'",
    "/trailing/",
    "/%E2%82%AC",
    "/a+b",
    "/bucket/key with spaces.txt",
  ];
  const QUERY_KEYS = ["a", "b", "prefix", "x-id", "list-type", "K ey", "é", "z"];
  const QUERY_VALUES = ["", "1", "a b", "a/b", "é", "~", "!*()'", "a=b&c", "%41", "+"];
  const HEADER_NAMES = [
    "content-type",
    "Content-Length",
    "x-amz-meta-a",
    "X-Amz-Meta-B",
    "x-amz-date",
    "x-amz-content-sha256",
    "x-amz-checksum-crc32",
    "user-agent",
    "authorization",
    "x-amzn-trace-id",
    "cache-control",
    "expect",
    "connection",
    "content-md5",
    "if-match",
    "x-amz-server-side-encryption",
    "range",
    "x-custom",
  ];
  const HEADER_VALUES = ["a", " a ", "a   b", "a\tb", '"quoted"', "text/plain", "123", "é", "", "x".repeat(40)];
  const REGIONS = ["us-east-1", "eu-west-1", "ap-south-1"];
  const SERVICES = ["s3", "dynamodb", "execute-api"];
  const STRINGS = ["string to sign", "string to sign ü é €", "", "a\nb"];

  // Linear congruential generator, so the cases are the same on each run.
  let seed = 12345;
  const random = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
  const pick = <T>(list: T[]): T => list[Math.floor(random() * list.length)];
  const chance = (p: number) => random() < p;
  const subset = (names: string[]) =>
    chance(0.5) ? new Set(names.filter(() => chance(0.5)).map((name) => name.toLowerCase())) : undefined;

  type Body = undefined | string | Uint8Array | ArrayBuffer | DataView | Readable;
  const makeBody = (): (() => Body) => {
    switch (Math.floor(random() * 7)) {
      case 0:
        return () => undefined;
      case 1:
        return () => "";
      case 2:
        return () => "hello ü world";
      case 3:
        return () => new Uint8Array([1, 2, 3, 250]);
      case 4:
        return () => new ArrayBuffer(8);
      case 5:
        return () => new DataView(new ArrayBuffer(4));
      default:
        return () => Readable.from(["x"]);
    }
  };

  interface Case {
    init: {
      credentials: AwsCredentialIdentity;
      region: string;
      service: string;
      uriEscapePath: boolean;
      applyChecksum: boolean | undefined;
    };
    request: () => HttpRequest;
    presign: boolean;
    options: Record<string, unknown>;
  }

  const makeCase = (n: number): Case => {
    const headers: HeaderBag = { host: "bucket.s3.amazonaws.com" };
    for (let i = Math.floor(random() * 7); i > 0; i--) {
      headers[pick(HEADER_NAMES)] = pick(HEADER_VALUES);
    }
    const query: QueryParameterBag = {};
    for (let i = Math.floor(random() * 4); i > 0; i--) {
      query[pick(QUERY_KEYS)] = chance(0.2) ? [pick(QUERY_VALUES), pick(QUERY_VALUES)] : pick(QUERY_VALUES);
    }
    const method = pick(METHODS);
    const path = pick(PATHS);
    const body = makeBody();
    // Host stays signable. With no signed header, the two classes differ, and the SDK always signs host.
    const unsignable = subset(HEADER_NAMES);
    const presign = chance(0.4);
    return {
      init: {
        credentials: {
          accessKeyId: `AKID${n % 7}`,
          secretAccessKey: `secret${n % 5}`,
          ...(chance(0.4) ? { sessionToken: `token/+${n % 3}` } : {}),
        },
        region: pick(REGIONS),
        service: pick(SERVICES),
        uriEscapePath: chance(0.5),
        applyChecksum: pick([true, false, undefined]),
      },
      request: () =>
        new HttpRequest({
          method,
          protocol: "https:",
          hostname: "bucket.s3.amazonaws.com",
          path,
          query: structuredClone(query),
          headers: { ...headers },
          body: body(),
        }),
      presign,
      options: {
        signingDate: new Date(Date.UTC(2020 + (n % 6), n % 12, 1 + (n % 27), n % 24, n % 60, n % 60)),
        ...(chance(0.3) ? { signingRegion: pick(REGIONS) } : {}),
        ...(chance(0.3) ? { signingService: pick(SERVICES) } : {}),
        ...(unsignable ? { unsignableHeaders: unsignable } : {}),
        ...(chance(0.5) ? { signableHeaders: subset(HEADER_NAMES) } : {}),
        ...(presign
          ? {
              expiresIn: pick([60, 3600, 604800]),
              unhoistableHeaders: subset(HEADER_NAMES),
              hoistableHeaders: subset(HEADER_NAMES),
            }
          : {}),
      },
    };
  };

  const comparable = (request: IHttpRequest) => ({
    method: request.method,
    path: request.path,
    query: request.query,
    headers: Object.entries(request.headers).sort(),
  });

  const cases = Array.from({ length: CASES }, (_, n) => makeCase(n));

  it(`signs and presigns ${CASES} generated requests identically`, async () => {
    for (let n = 0; n < cases.length; n++) {
      const { init, request, presign, options } = cases[n];
      const reference = new SignatureV4({ ...init, sha256: Sha256 });
      const fast = new AwsSignatureV4(init);
      const expected = presign ? await reference.presign(request(), options) : await reference.sign(request(), options);
      const actual = presign ? await fast.presign(request(), options) : await fast.sign(request(), options);
      expect(comparable(actual), `case ${n}`).toEqual(comparable(expected));
    }
  });

  it("signs strings identically, including non-ASCII", async () => {
    for (let n = 0; n < 40; n++) {
      const { init, options } = cases[n];
      const reference = new SignatureV4({ ...init, sha256: Sha256 });
      const fast = new AwsSignatureV4(init);
      const text = `${STRINGS[n % STRINGS.length]} ${n}`;
      expect(await fast.sign(text, options), `case ${n}`).toEqual(await reference.sign(text, options));
    }
  });
});
