import { Sha256 } from "@smithy/core/checksum";
import { HttpRequest } from "@smithy/core/protocols";
import { describe, expect, test as it } from "vitest";

import { AwsSignatureV4MultiRegion } from "./AwsSignatureV4MultiRegion";
import { AwsSignatureV4S3 } from "./AwsSignatureV4S3";
import { SignatureV4MultiRegion } from "./SignatureV4MultiRegion";

const credentials = { accessKeyId: "AKID", secretAccessKey: "secret", sessionToken: "token" };
const express = { accessKeyId: "EXPRESS", secretAccessKey: "express-secret", sessionToken: "express-token" };
const signingDate = new Date("2020-02-03T04:05:06.789Z");
const init = { service: "s3", region: "us-west-2", credentials, sha256: Sha256, uriEscapePath: false, runtime: "node" };

const request = () =>
  new HttpRequest({
    method: "GET",
    hostname: "bucket--usw2-az1--x-s3.s3express-usw2-az1.us-west-2.amazonaws.com",
    path: "/key",
    query: { "list-type": "2" },
    headers: { host: "h", "x-amz-content-sha256": "UNSIGNED-PAYLOAD" },
  });

const sorted = (r: { headers: Record<string, string> }) => Object.entries(r.headers).sort();

describe(AwsSignatureV4S3.name, () => {
  const reference = new SignatureV4MultiRegion(init);
  const actual = new AwsSignatureV4S3(init);

  it("inherits the init version that lets the config resolver keep one signer", () => {
    expect((AwsSignatureV4S3 as { initv?: number }).initv).toBe(2);
  });

  it("signs like SignatureV4MultiRegion", async () => {
    const expected = await reference.sign(request(), { signingDate });
    const signed = await actual.sign(request(), { signingDate });
    expect(sorted(signed)).toEqual(sorted(expected));
  });

  it("presigns like SignatureV4MultiRegion", async () => {
    const expected = await reference.presign(request(), { signingDate });
    const signed = await actual.presign(request(), { signingDate });
    expect(signed.query).toEqual(expected.query);
  });

  it("signs with alternate credentials like SignatureV4MultiRegion", async () => {
    const expectedRequest = request();
    const actualRequest = request();
    const expected = await reference.signWithCredentials(expectedRequest, express, { signingDate });
    const signed = await actual.signWithCredentials(actualRequest, express, { signingDate });
    expect(sorted(signed)).toEqual(sorted(expected));
    expect(signed.headers["x-amz-security-token"]).toBeUndefined();
    expect(actualRequest.headers["x-amz-s3session-token"]).toBe("express-token");
  });

  it("presigns with alternate credentials like SignatureV4MultiRegion", async () => {
    const expectedRequest = request();
    const actualRequest = request();
    const expected = await reference.presignWithCredentials(expectedRequest, express, { signingDate });
    const signed = await actual.presignWithCredentials(actualRequest, express, { signingDate });
    expect(signed.query).toEqual(expected.query);
    expect(sorted(signed)).toEqual(sorted(expected));
  });

  it("does not use the alternate credentials for the next request", async () => {
    const before = await actual.sign(request(), { signingDate });
    await actual.signWithCredentials(request(), express, { signingDate });
    const after = await actual.sign(request(), { signingDate });
    expect(after.headers.authorization).toEqual(before.headers.authorization);
  });

  it("rejects presignWithCredentials for region *", async () => {
    await expect(actual.presignWithCredentials(request(), express, { signingRegion: "*" })).rejects.toThrow(
      "not supported for [signingRegion=*]"
    );
  });
});

describe(AwsSignatureV4MultiRegion.name, () => {
  it("does not expose S3 Express methods", () => {
    const signer = new AwsSignatureV4MultiRegion(init);
    expect("signWithCredentials" in signer).toBe(false);
    expect("presignWithCredentials" in signer).toBe(false);
  });

  it("delegates region * to SigV4a and fails clearly when none is installed", async () => {
    const signer = new AwsSignatureV4MultiRegion({ ...init, runtime: "node" });
    await expect(signer.sign(request(), { signingRegion: "*" })).rejects.toThrow(/SigV4a|CRT/);
  });
});
