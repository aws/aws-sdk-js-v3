import { SignatureV4a } from "@aws-sdk/signature-v4a";
import { Sha256 } from "@smithy/core/checksum";
import { HttpRequest } from "@smithy/core/protocols";
import { signatureV4aContainer } from "@smithy/signature-v4";
import { afterEach, beforeEach, describe, expect, test as it } from "vitest";

import { AwsSignatureV4MultiRegion } from "./AwsSignatureV4MultiRegion";
import { AwsSignatureV4S3 } from "./AwsSignatureV4S3";
import { signatureV4CrtContainer } from "./signature-v4-crt-container";

const credentials = { accessKeyId: "AKID", secretAccessKey: "secret", sessionToken: "token" };
const signingDate = new Date("2020-02-03T04:05:06.789Z");
const init = { service: "sts", region: "us-west-2", credentials, sha256: Sha256, runtime: "node" };

const request = () =>
  new HttpRequest({
    method: "POST",
    hostname: "sts.us-west-2.amazonaws.com",
    path: "/",
    headers: { host: "sts.us-west-2.amazonaws.com", "content-type": "application/x-www-form-urlencoded" },
    body: "Action=GetCallerIdentity&Version=2011-06-15",
  });

describe(AwsSignatureV4MultiRegion.name, () => {
  const CrtSignerV4 = signatureV4CrtContainer.CrtSignerV4;

  beforeEach(() => {
    signatureV4aContainer.SignatureV4a = SignatureV4a;
    signatureV4CrtContainer.CrtSignerV4 = null;
  });

  afterEach(() => {
    signatureV4aContainer.SignatureV4a = null;
    signatureV4CrtContainer.CrtSignerV4 = CrtSignerV4;
  });

  it.each(["us-west-2", "us-west-2,us-east-1", "us-west-*", "*"])(
    "signs with SigV4a for signingAlgorithm sigv4a and signingRegion %s",
    async (signingRegion) => {
      const signer = new AwsSignatureV4MultiRegion(init);
      const signed = await signer.sign(request(), { signingDate, signingRegion, signingAlgorithm: "sigv4a" });

      expect(signed.headers.authorization).toMatch(
        /^AWS4-ECDSA-P256-SHA256 Credential=AKID\/20200203\/sts\/aws4_request,/
      );
      expect(signed.headers["x-amz-region-set"]).toBe(signingRegion);
    }
  );

  it("signs with SigV4a for signingRegion * without signingAlgorithm", async () => {
    const signer = new AwsSignatureV4MultiRegion(init);
    const signed = await signer.sign(request(), { signingDate, signingRegion: "*" });

    expect(signed.headers.authorization).toMatch(/^AWS4-ECDSA-P256-SHA256 /);
    expect(signed.headers["x-amz-region-set"]).toBe("*");
  });

  it("signs with SigV4 for a signingRegion other than * without signingAlgorithm", async () => {
    const signer = new AwsSignatureV4MultiRegion(init);
    const signed = await signer.sign(request(), { signingDate, signingRegion: "us-east-1" });

    expect(signed.headers.authorization).toMatch(
      /^AWS4-HMAC-SHA256 Credential=AKID\/20200203\/us-east-1\/sts\/aws4_request,/
    );
    expect(signed.headers["x-amz-region-set"]).toBeUndefined();
  });

  it("requires the CRT to presign with signingAlgorithm sigv4a", async () => {
    const signer = new AwsSignatureV4MultiRegion(init);

    await expect(
      signer.presign(request(), { signingDate, signingRegion: "us-west-2", signingAlgorithm: "sigv4a" })
    ).rejects.toThrow(/presign with signingRegion '\*' is only supported when using the CRT dependency/);
  });

  it("fails clearly for signingAlgorithm sigv4a when no SigV4a implementation is installed", async () => {
    signatureV4aContainer.SignatureV4a = null;
    const signer = new AwsSignatureV4MultiRegion(init);

    await expect(
      signer.sign(request(), { signingDate, signingRegion: "us-west-2", signingAlgorithm: "sigv4a" })
    ).rejects.toThrow("Neither CRT nor JS SigV4a implementation is available.");
  });
});

describe(AwsSignatureV4S3.name, () => {
  const express = { accessKeyId: "EXPRESS", secretAccessKey: "express-secret", sessionToken: "express-token" };

  beforeEach(() => {
    signatureV4aContainer.SignatureV4a = SignatureV4a;
  });

  afterEach(() => {
    signatureV4aContainer.SignatureV4a = null;
  });

  it("requires the CRT to signWithCredentials with signingAlgorithm sigv4a", async () => {
    const signer = new AwsSignatureV4S3({ ...init, service: "s3" });

    await expect(
      signer.signWithCredentials(request(), express, { signingRegion: "us-west-2", signingAlgorithm: "sigv4a" })
    ).rejects.toThrow(/signWithCredentials with signingRegion '\*' is only supported when using the CRT dependency/);
  });

  it("rejects presignWithCredentials with signingAlgorithm sigv4a", async () => {
    const signer = new AwsSignatureV4S3({ ...init, service: "s3" });

    await expect(
      signer.presignWithCredentials(request(), express, { signingRegion: "us-west-2", signingAlgorithm: "sigv4a" })
    ).rejects.toThrow("Method presignWithCredentials is not supported for [signingRegion=*].");
  });
});
