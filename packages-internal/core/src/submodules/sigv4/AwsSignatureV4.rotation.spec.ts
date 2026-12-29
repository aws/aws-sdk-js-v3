import { Sha256 } from "@smithy/core/checksum";
import { HttpRequest } from "@smithy/core/protocols";
import { SignatureV4 } from "@smithy/signature-v4";
import type { AwsCredentialIdentity, DateInput } from "@smithy/types";
import { describe, expect, test as it } from "vitest";

import { AwsSignatureV4 as NodeAwsSignatureV4 } from "./index";
import { AwsSignatureV4 as BrowserAwsSignatureV4 } from "./index.browser";

const request = (path = "/key") =>
  new HttpRequest({
    method: "GET",
    protocol: "https:",
    hostname: "bucket.s3.amazonaws.com",
    path,
    query: { prefix: "a b" },
    headers: { host: "bucket.s3.amazonaws.com", "x-amz-meta-a": "v" },
  });

const credentialsList = (count: number): AwsCredentialIdentity[] =>
  Array.from({ length: count }, (_, i) => ({
    accessKeyId: `AKID${i % 17}`,
    secretAccessKey: `secret-${i}`,
    ...(i % 3 === 0 ? { sessionToken: `token-${i}` } : {}),
  }));

describe.each([
  ["node", NodeAwsSignatureV4],
  ["browser", BrowserAwsSignatureV4],
] as const)("AwsSignatureV4 across days, credentials and concurrent calls (%s)", (_, AwsSignatureV4) => {
  const init = { service: "s3", region: "us-west-2", uriEscapePath: false };
  const reference = (credentials: AwsCredentialIdentity | (() => Promise<AwsCredentialIdentity>)) =>
    new SignatureV4({ ...init, credentials, sha256: Sha256 });

  describe("signing date", () => {
    const DATES: DateInput[] = [
      new Date("2026-12-31T23:59:59.999Z"),
      new Date("2027-01-01T00:00:00.000Z"),
      new Date("2026-12-31T23:59:59.000Z"),
      new Date("2024-02-29T23:59:59.999Z"),
      new Date("2024-03-01T00:00:00.000Z"),
      new Date("2023-02-28T23:59:59.999Z"),
      new Date("2023-03-01T00:00:00.000Z"),
      new Date("1999-12-31T23:59:59.999Z"),
      new Date("2100-02-28T12:00:00.000Z"),
      new Date(0),
      1580702706,
      "1580702706",
      "2020-02-03T04:05:06.789Z",
      "2020-02-03T04:05:06Z",
    ];

    it("re-derives the key when the UTC day changes, in either direction", async () => {
      const credentials = credentialsList(1)[0];
      const signer = new AwsSignatureV4({ ...init, credentials });
      const expected = reference(credentials);
      for (let round = 0; round < 3; round++) {
        for (const signingDate of DATES) {
          const actual = await signer.sign(request(), { signingDate });
          const wanted = await expected.sign(request(), { signingDate });
          expect(actual.headers.authorization, String(signingDate)).toEqual(wanted.headers.authorization);
          expect(actual.headers["x-amz-date"], String(signingDate)).toEqual(wanted.headers["x-amz-date"]);
        }
      }
    });

    it("formats whole seconds and sub-second differences like the reference", async () => {
      const credentials = credentialsList(1)[0];
      const signer = new AwsSignatureV4({ ...init, credentials });
      const expected = reference(credentials);
      const base = Date.UTC(2026, 11, 28, 18, 0, 0);
      for (const offset of [0, 1, 499, 999, 1000, 1001, 59_999, 60_000, 3_599_999, 3_600_000, 86_399_999, 86_400_000]) {
        const signingDate = new Date(base + offset);
        expect((await signer.sign(request(), { signingDate })).headers.authorization, `+${offset} ms`).toEqual(
          (await expected.sign(request(), { signingDate })).headers.authorization
        );
      }
    });

    it("presigns across the day change like the reference", async () => {
      const credentials = credentialsList(1)[0];
      const signer = new AwsSignatureV4({ ...init, credentials });
      const expected = reference(credentials);
      for (const signingDate of DATES) {
        expect((await signer.presign(request(), { signingDate, expiresIn: 600 })).query, String(signingDate)).toEqual(
          (await expected.presign(request(), { signingDate, expiresIn: 600 })).query
        );
      }
    });
  });

  describe("credentials", () => {
    it("signs with the credentials of each call as they rotate, including past the key cache size", async () => {
      const list = credentialsList(130);
      let call = 0;
      const signer = new AwsSignatureV4({ ...init, credentials: async () => list[call++ % list.length] });
      const signingDate = new Date("2026-12-28T18:00:00Z");
      const order = [
        ...list.keys(),
        ...Array.from({ length: 30 }, (_, i) => i),
        ...Array.from({ length: 30 }, (_, i) => 129 - i),
      ];
      call = 0;
      for (let n = 0; n < order.length; n++) {
        const index = order[n];
        call = index;
        const actual = await signer.sign(request(), { signingDate });
        const wanted = await reference(list[index]).sign(request(), { signingDate });
        expect(actual.headers, `credentials ${index}`).toEqual(wanted.headers);
      }
    });

    it("uses a changed secret for the same access key id", async () => {
      let secret = "one";
      const signer = new AwsSignatureV4({
        ...init,
        credentials: async () => ({ accessKeyId: "AKID", secretAccessKey: secret }),
      });
      const signingDate = new Date("2026-12-28T18:00:00Z");
      const results: string[] = [];
      for (const next of ["one", "two", "one", "three", "two"]) {
        secret = next;
        const actual = await signer.sign(request(), { signingDate });
        const wanted = await reference({ accessKeyId: "AKID", secretAccessKey: next }).sign(request(), { signingDate });
        expect(actual.headers.authorization, next).toEqual(wanted.headers.authorization);
        results.push(actual.headers.authorization);
      }
      expect(new Set(results).size).toEqual(3);
    });

    it("uses a changed session token without re-deriving a different key", async () => {
      let sessionToken: string | undefined = "a";
      const signer = new AwsSignatureV4({
        ...init,
        credentials: async () => ({ accessKeyId: "AKID", secretAccessKey: "secret", sessionToken }),
      });
      const signingDate = new Date("2026-12-28T18:00:00Z");
      for (const next of ["a", "b", undefined, "a"]) {
        sessionToken = next;
        const actual = await signer.sign(request(), { signingDate });
        const wanted = await reference({ accessKeyId: "AKID", secretAccessKey: "secret", sessionToken: next }).sign(
          request(),
          { signingDate }
        );
        expect(actual.headers, String(next)).toEqual(wanted.headers);
      }
    });

    it("keeps a key per region and service", async () => {
      const credentials = credentialsList(1)[0];
      const signer = new AwsSignatureV4({ ...init, credentials });
      const expected = reference(credentials);
      const signingDate = new Date("2026-12-28T18:00:00Z");
      for (let round = 0; round < 2; round++) {
        for (const [signingRegion, signingService] of [
          ["us-east-1", "s3"],
          ["eu-west-1", "s3"],
          ["us-east-1", "s3-outposts"],
          [undefined, undefined],
          ["us-east-1", "s3"],
        ]) {
          const options = { signingDate, signingRegion, signingService };
          expect((await signer.sign(request(), options)).headers.authorization).toEqual(
            (await expected.sign(request(), options)).headers.authorization
          );
        }
      }
    });

    it("rejects credentials that are not valid objects", async () => {
      for (const credentials of [undefined, null, {}, { accessKeyId: "a" }, { secretAccessKey: "b" }, "text"]) {
        const signer = new AwsSignatureV4({ ...init, credentials: async () => credentials as never });
        await expect(signer.sign(request(), {})).rejects.toThrow("Resolved credential object is not valid");
      }
    });
  });

  describe("concurrent calls", () => {
    const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    it("signs interleaved calls with different credentials, dates, regions and services like sequential calls", async () => {
      const list = credentialsList(8);
      const CALLS = 160;
      let call = 0;
      const signer = new AwsSignatureV4({
        ...init,
        credentials: async () => {
          const credentials = list[call++ % list.length];
          await delay(Math.floor(Math.random() * 3));
          return credentials;
        },
      });

      const plan = Array.from({ length: CALLS }, (_, i) => ({
        credentials: list[i % list.length],
        signingDate: new Date(Date.UTC(2026, 11, 28 + (i % 5), i % 24, i % 60, i % 60)),
        signingRegion: ["us-east-1", "eu-west-1", undefined][i % 3],
        signingService: ["s3", undefined, "s3-outposts"][i % 3],
        kind: ["sign", "presign", "string"][i % 3] as "sign" | "presign" | "string",
      }));

      call = 0;
      const actual = await Promise.all(
        plan.map(({ signingDate, signingRegion, signingService, kind }) => {
          const options = { signingDate, signingRegion, signingService };
          if (kind === "sign") {
            return signer.sign(request(), options).then((r) => r.headers.authorization);
          }
          if (kind === "presign") {
            return signer.presign(request(), { ...options, expiresIn: 900 }).then((r) => r.query!["X-Amz-Signature"]);
          }
          return signer.sign("string to sign", options);
        })
      );

      for (let i = 0; i < CALLS; i++) {
        const { credentials, signingDate, signingRegion, signingService, kind } = plan[i];
        const options = { signingDate, signingRegion, signingService };
        const expected = reference(credentials);
        const wanted =
          kind === "sign"
            ? (await expected.sign(request(), options)).headers.authorization
            : kind === "presign"
              ? (await expected.presign(request(), { ...options, expiresIn: 900 })).query!["X-Amz-Signature"]
              : await expected.sign("string to sign", options);
        expect(actual[i], `call ${i} (${kind})`).toEqual(wanted);
      }
    });

    it("signs many concurrent requests with one credential like sequential calls", async () => {
      const credentials = credentialsList(1)[0];
      const signer = new AwsSignatureV4({ ...init, credentials: async () => credentials });
      const signingDate = new Date("2026-12-28T18:00:00Z");
      const requests = Array.from({ length: 200 }, (_, i) => request(`/key-${i}`));
      const actual = await Promise.all(requests.map((r) => signer.sign(r, { signingDate })));
      const expected = reference(credentials);
      for (let i = 0; i < requests.length; i++) {
        expect(actual[i].headers.authorization, `request ${i}`).toEqual(
          (await expected.sign(request(`/key-${i}`), { signingDate })).headers.authorization
        );
      }
    });
  });

  describe("input requests", () => {
    it("leaves the request it was given unchanged", async () => {
      const credentials = credentialsList(1)[0];
      const signer = new AwsSignatureV4({ ...init, credentials });
      const input = request();
      const before = JSON.stringify(input);
      await signer.sign(input, {});
      await signer.presign(input, {});
      expect(JSON.stringify(input)).toEqual(before);
    });
  });
});

describe("AwsSignatureV4 return types", () => {
  const credentials = credentialsList(1)[0];
  const init = { service: "s3", region: "us-west-2", credentials };

  it("node signs synchronously when the credentials and region are given", () => {
    const signer = new NodeAwsSignatureV4(init);
    const signed = signer.signRequest(request(), { signingDate: new Date() }, credentials);
    expect(signed).not.toBeInstanceOf(Promise);
    expect((signed as HttpRequest).headers.authorization).toBeDefined();
    const presigned = signer.presignWith(request(), { signingDate: new Date() }, credentials);
    expect(presigned).not.toBeInstanceOf(Promise);
  });

  it("browser signs asynchronously", async () => {
    const signer = new BrowserAwsSignatureV4(init);
    const signed = signer.signRequest(request(), { signingDate: new Date() }, credentials);
    expect(signed).toBeInstanceOf(Promise);
    expect((await signed).headers.authorization).toBeDefined();
  });

  it("node waits for a region given as a provider", async () => {
    const signer = new NodeAwsSignatureV4({ ...init, region: async () => "eu-west-1" });
    const signed = signer.signRequest(request(), { signingDate: new Date() }, credentials);
    expect(signed).toBeInstanceOf(Promise);
    expect((await signed).headers.authorization).toContain("/eu-west-1/");
  });
});
