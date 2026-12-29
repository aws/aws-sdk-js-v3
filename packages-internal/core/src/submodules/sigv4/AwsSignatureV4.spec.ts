import { Sha256 } from "@smithy/core/checksum";
import { HttpRequest } from "@smithy/core/protocols";
import type { AwsCredentialIdentity } from "@smithy/types";
import { SignatureV4 } from "@smithy/signature-v4";
import { describe, expect, test as it } from "vitest";

import { AwsSignatureV4 as NodeAwsSignatureV4 } from "./index";
import { AwsSignatureV4 as BrowserAwsSignatureV4 } from "./index.browser";
import { credentials, region, requests, service, signingDate } from "./suite.fixture";

describe.each([
  ["node", NodeAwsSignatureV4],
  ["browser", BrowserAwsSignatureV4],
] as const)("AWS Signature Version 4 Test Suite (%s)", (_, AwsSignatureV4) => {
  const signer = new AwsSignatureV4({ credentials, region, service, applyChecksum: false });

  for (const { name, request, authorization } of requests) {
    it(`should calculate the correct signature for ${name}`, async () => {
      const signed = await signer.sign(new HttpRequest(request), { signingDate });
      expect(signed.headers["authorization"]).toEqual(authorization);
    });
  }
});

describe.each([
  ["node", NodeAwsSignatureV4],
  ["browser", BrowserAwsSignatureV4],
] as const)("AwsSignatureV4 matches SignatureV4 (%s)", (_, AwsSignatureV4) => {
  const creds: AwsCredentialIdentity = { accessKeyId: "AKID", secretAccessKey: "secret", sessionToken: "token" };
  const date = new Date("2020-02-03T04:05:06.789Z");

  const inits = [
    { service: "s3", region: "us-west-2", credentials: creds, uriEscapePath: false },
    { service: "s3", region: () => Promise.resolve("eu-west-1"), credentials: () => Promise.resolve(creds) },
    { service: "foo", region: "us-east-1", credentials: { accessKeyId: "a", secretAccessKey: "b" } },
    { service: "foo", region: "us-east-1", credentials: creds, applyChecksum: false },
  ];

  const requestsToSign = (): HttpRequest[] => [
    new HttpRequest({ method: "HEAD", hostname: "bucket.s3.amazonaws.com", path: "/key", headers: { host: "h" } }),
    new HttpRequest({
      method: "GET",
      hostname: "h",
      path: "/a b/../c//d/é",
      query: { z: "1", a: ["y", "x"], "b c": "d!e'f(g)h*i" },
      headers: {
        Host: "h",
        "User-Agent": "ua",
        "X-Amz-Meta-A": "  spaced   value\t\twith\ttabs ",
        "x-amz-date": "stale",
        Authorization: "stale",
        Date: "stale",
        "proxy-x": "1",
        "sec-x": "1",
        connection: "keep-alive",
      },
    }),
    new HttpRequest({
      method: "PUT",
      hostname: "h",
      path: "/k",
      headers: { host: "h", "content-length": "5" },
      body: "hello",
    }),
    new HttpRequest({
      method: "PUT",
      hostname: "h",
      path: "/k",
      headers: { host: "h" },
      body: new Uint8Array([1, 2, 3, 4]).subarray(1, 3),
    }),
    new HttpRequest({ method: "PUT", hostname: "h", path: "/k", headers: { host: "h" }, body: new ArrayBuffer(4) }),
    new HttpRequest({ method: "PUT", hostname: "h", path: "/k", headers: { host: "h" }, body: { pipe() {} } }),
    new HttpRequest({
      method: "PUT",
      hostname: "h",
      path: "/k",
      headers: { host: "h", "X-Amz-Content-Sha256": "UNSIGNED-PAYLOAD" },
    }),
  ];

  const sorted = (request: { headers: Record<string, string> }) => Object.entries(request.headers).sort();

  inits.forEach((init, index) => {
    it(`signs requests identically for init ${index}`, async () => {
      const reference = new SignatureV4({ ...init, sha256: Sha256 });
      const fast = new AwsSignatureV4(init);
      for (const options of [
        { signingDate: date },
        { signingDate: date, signingRegion: "ap-south-1", signingService: "other" },
        { signingDate: date, signingService: "" },
        { signingDate: date, unsignableHeaders: new Set(["host"]) },
        { signingDate: date, signableHeaders: new Set(["user-agent", "connection"]) },
      ]) {
        const left = requestsToSign();
        const right = requestsToSign();
        for (let i = 0; i < left.length; i++) {
          const expected = await reference.sign(left[i], options);
          const actual = await fast.sign(right[i], options);
          expect(sorted(actual)).toEqual(sorted(expected));
          expect(actual.query).toEqual(expected.query);
          expect(actual.path).toEqual(expected.path);
          expect(actual.body).toBe(right[i].body);
        }
      }
    });

    it(`does not mutate the request for init ${index}`, async () => {
      const fast = new AwsSignatureV4(init);
      const request = requestsToSign()[1];
      const before = JSON.stringify(request);
      const signed = await fast.sign(request, { signingDate: date });
      expect(JSON.stringify(request)).toEqual(before);
      expect(signed).not.toBe(request);
      expect(signed.headers).not.toBe(request.headers);
      expect(signed.query).not.toBe(request.query);
    });

    it(`presigns identically for init ${index}`, async () => {
      const reference = new SignatureV4({ ...init, sha256: Sha256 });
      const fast = new AwsSignatureV4(init);
      for (const options of [
        { signingDate: date, expiresIn: 600 },
        {
          signingDate: date,
          signingRegion: "ap-south-1",
          signingService: "other",
          unhoistableHeaders: new Set(["x-amz-meta-a"]),
        },
      ]) {
        const left = requestsToSign();
        const right = requestsToSign();
        for (let i = 0; i < left.length; i++) {
          const expected = await reference.presign(left[i], options);
          const actual = await fast.presign(right[i], options);
          expect(actual.query).toEqual(expected.query);
          expect(sorted(actual)).toEqual(sorted(expected));
        }
      }
    });

    it(`signs strings, events and messages identically for init ${index}`, async () => {
      const reference = new SignatureV4({ ...init, sha256: Sha256 });
      const fast = new AwsSignatureV4(init);
      expect(await fast.sign("string to sign", { signingDate: date })).toEqual(
        await reference.sign("string to sign", { signingDate: date })
      );
      const eventOptions = { signingDate: date, priorSignature: "ab".repeat(32) };
      const event = { headers: new Uint8Array([1, 2, 3]), payload: new Uint8Array([4, 5, 6]) };
      expect(await fast.sign(event, eventOptions)).toEqual(await reference.sign(event, eventOptions));
      const message = {
        message: { headers: { ":a": { type: "string" as const, value: "b" } }, body: new Uint8Array([7, 8]) },
        priorSignature: "cd".repeat(32),
      };
      expect(await fast.sign(message, { signingDate: date })).toEqual(
        await reference.sign(message, { signingDate: date })
      );
    });
  });

  it("uses new credentials after they change", async () => {
    let current: AwsCredentialIdentity = { accessKeyId: "A1", secretAccessKey: "s1" };
    const fast = new AwsSignatureV4({ service: "s3", region: "us-east-1", credentials: async () => current });
    const request = () => new HttpRequest({ method: "GET", hostname: "h", path: "/", headers: { host: "h" } });
    const first = await fast.sign(request(), { signingDate: date });
    current = { accessKeyId: "A1", secretAccessKey: "s2" };
    const second = await fast.sign(request(), { signingDate: date });
    const expected = await new SignatureV4({
      service: "s3",
      region: "us-east-1",
      credentials: current,
      sha256: Sha256,
    }).sign(request(), { signingDate: date });
    expect(second.headers.authorization).not.toEqual(first.headers.authorization);
    expect(second.headers.authorization).toEqual(expected.headers.authorization);
  });

  it("falls back for header names that differ only by case", async () => {
    const init = { service: "s3", region: "us-east-1", credentials: creds };
    const make = () =>
      new HttpRequest({ method: "GET", hostname: "h", path: "/", headers: { host: "h", "X-A": "1", "x-a": "2" } });
    const expected = await new SignatureV4({ ...init, sha256: Sha256 }).sign(make(), { signingDate: date });
    const actual = await new AwsSignatureV4(init).sign(make(), { signingDate: date });
    expect(actual.headers.authorization).toEqual(expected.headers.authorization);
  });

  it("rejects invalid credentials", async () => {
    const fast = new AwsSignatureV4({ service: "s3", region: "us-east-1", credentials: {} as any });
    await expect(fast.sign("x")).rejects.toThrow("Resolved credential object is not valid");
  });
});
