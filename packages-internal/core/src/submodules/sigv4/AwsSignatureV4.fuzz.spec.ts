import { Sha256 } from "@smithy/core/checksum";
import { HttpRequest } from "@smithy/core/protocols";
import { SignatureV4 } from "@smithy/signature-v4";
import type { HeaderBag, HttpRequest as IHttpRequest, QueryParameterBag } from "@smithy/types";
import { Readable } from "node:stream";
import { describe, expect, test as it } from "vitest";

import { AwsSignatureV4 as NodeAwsSignatureV4 } from "./index";
import { AwsSignatureV4 as BrowserAwsSignatureV4 } from "./index.browser";

/**
 * Compares AwsSignatureV4 with SignatureV4 on requests generated one character at a time. FUZZ_CASES raises the
 * count for a longer run. The generator is seeded, so a failure is reproducible from the case number in its name.
 */
const SCALE = Number(process.env.FUZZ_CASES ?? 0);

const TOKEN_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-!#$%&'*+.^_`|~";
const VALUE_CHARS = "abcXYZ019 \t\r\n!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~éüß€😀\u00a0";
const PATH_CHARS = "abcXYZ019 /./../%!*'()~-_.:@é€😀+;=,";
const QUERY_CHARS = "abcXYZ019 &=?#%+/~-_.!*'()é€😀\u0000";
const KNOWN_NAMES = [
  "host",
  "x-amz-date",
  "x-amz-content-sha256",
  "x-amz-security-token",
  "content-type",
  "user-agent",
  "authorization",
  "date",
  "connection",
  "expect",
  "proxy-connection",
  "sec-ch-ua",
  "x-amzn-trace-id",
  "content-md5",
  "x-amz-meta-x",
];

describe.each([
  ["node", NodeAwsSignatureV4, 500],
  ["browser", BrowserAwsSignatureV4, 120],
] as const)("AwsSignatureV4 fuzz against SignatureV4 (%s)", (_, AwsSignatureV4, defaultCases) => {
  const CASES = SCALE || defaultCases;

  let seed = 20261228;
  const random = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
  const int = (max: number) => Math.floor(random() * max);
  const chance = (p: number) => random() < p;
  const pick = <T>(list: readonly T[]): T => list[int(list.length)];
  const text = (alphabet: string, max: number): string => {
    const characters = Array.from(alphabet);
    return Array.from({ length: int(max + 1) }, () => pick(characters)).join("");
  };
  const mixCase = (name: string) =>
    chance(0.3) ? name.toUpperCase() : chance(0.2) ? name[0]?.toUpperCase() + name.slice(1) : name;

  const randomHeaders = (): HeaderBag => {
    const headers: HeaderBag = { host: `${text("abcdef0123456789", 10) || "h"}.example.com` };
    for (let i = int(chance(0.05) ? 90 : 12); i > 0; i--) {
      const name = chance(0.5) ? mixCase(pick(KNOWN_NAMES)) : mixCase(`x-amz-${text(TOKEN_CHARS, 14) || "k"}`);
      headers[name] = text(VALUE_CHARS, chance(0.1) ? 300 : 24);
    }
    return headers;
  };

  const randomQuery = (): QueryParameterBag => {
    const query: QueryParameterBag = {};
    for (let i = int(chance(0.05) ? 80 : 6); i > 0; i--) {
      const key = text(QUERY_CHARS, 8);
      const roll = random();
      query[key] =
        roll < 0.15
          ? [text(QUERY_CHARS, 6), text(QUERY_CHARS, 6), text(QUERY_CHARS, 6)]
          : roll < 0.2
            ? []
            : roll < 0.25
              ? (null as never)
              : text(QUERY_CHARS, 12);
    }
    return query;
  };

  const randomBody = (): (() => unknown) => {
    switch (int(8)) {
      case 0:
        return () => undefined;
      case 1:
        return () => "";
      case 2: {
        const value = text(VALUE_CHARS, 3000);
        return () => value;
      }
      case 3: {
        const bytes = Uint8Array.from({ length: int(2000) }, () => int(256));
        return () => bytes;
      }
      case 4: {
        const bytes = Uint8Array.from({ length: int(64) }, () => int(256));
        return () => bytes.buffer.slice(0);
      }
      case 5: {
        const bytes = Uint8Array.from({ length: 16 }, () => int(256));
        return () => new DataView(bytes.buffer, 2, 9);
      }
      case 6:
        return () => Readable.from(["streamed"]);
      default:
        return () => ({ unknown: true });
    }
  };

  const randomPath = () => (chance(0.9) ? "/" : "") + text(PATH_CHARS, 40);

  const SIGNING_DATES = [
    () => new Date(Date.UTC(2000 + int(100), int(12), 1 + int(28), int(24), int(60), int(60), int(1000))),
    () => Date.UTC(2000 + int(100), int(12), 1 + int(28)) / 1000 + int(86400),
    () => new Date(Date.UTC(2020 + int(10), int(12), 1 + int(28), int(24), int(60), int(60))).toISOString(),
  ];

  const comparable = (request: IHttpRequest) => ({
    method: request.method,
    path: request.path,
    query: request.query,
    headers: Object.entries(request.headers).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
  });

  it(`signs and presigns ${CASES} generated requests identically`, async () => {
    for (let n = 0; n < CASES; n++) {
      const init = {
        credentials: {
          accessKeyId: `AKID${text("ABCDEFGHIJ0123456789", 12)}`,
          secretAccessKey: text(VALUE_CHARS, 40) || "s",
          ...(chance(0.4) ? { sessionToken: text(VALUE_CHARS, 60) || "t" } : {}),
        },
        region: pick(["us-east-1", "eu-west-1", "ap-southeast-2", "us-gov-west-1"]),
        service: pick(["s3", "dynamodb", "execute-api", "s3-outposts"]),
        uriEscapePath: chance(0.5),
        applyChecksum: pick([true, false, undefined]),
      };
      const method = pick(["GET", "PUT", "POST", "HEAD", "DELETE", "PATCH"]);
      const path = randomPath();
      const headers = randomHeaders();
      const query = randomQuery();
      const body = randomBody();
      const presign = chance(0.35);
      const names = Object.keys(headers).map((name) => name.toLowerCase());
      const subset = (include: number) => new Set(names.filter(() => chance(include)));
      // Host stays signable. With no signed header the two classes differ, and the SDK always signs host.
      const options: Record<string, unknown> = {
        signingDate: pick(SIGNING_DATES)(),
        ...(chance(0.3) ? { signingRegion: pick(["us-west-2", "eu-central-1"]) } : {}),
        ...(chance(0.3) ? { signingService: pick(["s3", "sts"]) } : {}),
        ...(chance(0.3) ? { unsignableHeaders: new Set([...subset(0.3)].filter((name) => name !== "host")) } : {}),
        ...(chance(0.3) ? { signableHeaders: subset(0.5) } : {}),
        ...(presign
          ? {
              expiresIn: pick([1, 60, 3600, 604800]),
              ...(chance(0.4) ? { unhoistableHeaders: subset(0.4) } : {}),
              ...(chance(0.4) ? { hoistableHeaders: subset(0.4) } : {}),
            }
          : {}),
      };
      const make = () =>
        new HttpRequest({
          method,
          protocol: "https:",
          hostname: headers.host,
          path,
          query: structuredClone(query),
          headers: { ...headers },
          body: body(),
        });

      const reference = new SignatureV4({ ...init, sha256: Sha256 });
      const signer = new AwsSignatureV4(init);
      const attempt = async <T>(fn: () => Promise<T>) => {
        try {
          return { value: await fn() };
        } catch (error) {
          return { error: String(error) };
        }
      };
      const expected = await attempt(() =>
        presign ? reference.presign(make(), options) : reference.sign(make(), options)
      );
      const actual = await attempt(() => (presign ? signer.presign(make(), options) : signer.sign(make(), options)));
      if ("error" in expected) {
        expect(actual, `case ${n}`).toHaveProperty("error");
      } else {
        expect(comparable((actual as { value: IHttpRequest }).value), `case ${n}`).toEqual(comparable(expected.value));
      }
    }
  });

  it(`signs ${CASES} generated strings, events and messages identically`, async () => {
    for (let n = 0; n < CASES; n++) {
      const init = {
        credentials: { accessKeyId: "AKIDFUZZ", secretAccessKey: text(VALUE_CHARS, 30) || "s" },
        region: "us-east-1",
        service: pick(["s3", "transcribe", "bedrock"]),
      };
      const options = {
        signingDate: pick(SIGNING_DATES)(),
        ...(chance(0.3) ? { signingRegion: "eu-west-1" } : {}),
        ...(chance(0.3) ? { signingService: "s3" } : {}),
      };
      const reference = new SignatureV4({ ...init, sha256: Sha256 });
      const signer = new AwsSignatureV4(init);

      const value = text(VALUE_CHARS, 200);
      expect(await signer.sign(value, options), `string ${n}`).toEqual(await reference.sign(value, options));

      const event = {
        headers: Uint8Array.from({ length: int(40) }, () => int(256)),
        payload: Uint8Array.from({ length: int(300) }, () => int(256)),
      };
      const eventOptions = { ...options, priorSignature: text("0123456789abcdef", 64) };
      if (event.payload.length > 0) {
        expect(await signer.sign(event, eventOptions), `event ${n}`).toEqual(await reference.sign(event, eventOptions));
      }

      const message = {
        message: {
          headers: {
            ":a": { type: "string" as const, value: text(VALUE_CHARS, 20) },
            ":b": { type: "integer" as const, value: int(1e6) },
            ":c": { type: "boolean" as const, value: chance(0.5) },
            ":d": { type: "byte" as const, value: int(128) },
            ":e": { type: "short" as const, value: int(30000) },
            ":f": { type: "binary" as const, value: Uint8Array.from({ length: int(20) }, () => int(256)) },
          },
          body: Uint8Array.from({ length: int(200) }, () => int(256)),
        },
        priorSignature: text("0123456789abcdef", 64),
      };
      expect(await signer.sign(message, options), `message ${n}`).toEqual(await reference.sign(message, options));
    }
  });
});
