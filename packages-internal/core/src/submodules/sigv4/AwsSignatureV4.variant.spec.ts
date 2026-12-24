import { Sha256 } from "@smithy/core/checksum";
import { HttpRequest } from "@smithy/core/protocols";
import { SignatureV4 } from "@smithy/signature-v4";
import { describe, expect, test as it } from "vitest";

import { AwsSignatureV4 } from "./AwsSignatureV4.browser";

describe("AwsSignatureV4 (browser variant)", () => {
  const credentials = { accessKeyId: "AKID", secretAccessKey: "secret", sessionToken: "token" };
  const init = { service: "s3", region: "us-west-2", credentials, sha256: Sha256, uriEscapePath: false };
  const signingDate = new Date("2020-02-03T04:05:06.789Z");
  const request = () =>
    new HttpRequest({ method: "GET", hostname: "h", path: "/key", headers: { host: "h" }, query: { a: "b" } });

  it("signs and presigns like SignatureV4", async () => {
    const reference = new SignatureV4(init);
    const signer = new AwsSignatureV4(init);
    expect((await signer.sign(request(), { signingDate })).headers).toEqual(
      (await reference.sign(request(), { signingDate })).headers
    );
    expect((await signer.presign(request(), { signingDate })).query).toEqual(
      (await reference.presign(request(), { signingDate })).query
    );
    expect(await signer.sign("string", { signingDate })).toEqual(await reference.sign("string", { signingDate }));
  });

  it("uses override credentials for one call only", async () => {
    class Subclass extends AwsSignatureV4 {
      public withCredentials(r: HttpRequest) {
        return this.signRequest(r, { signingDate }, { accessKeyId: "OTHER", secretAccessKey: "other" });
      }
    }
    const signer = new Subclass(init);
    const before = await signer.sign(request(), { signingDate });
    const other = await signer.withCredentials(request());
    const after = await signer.sign(request(), { signingDate });
    expect(other.headers.authorization).toContain("Credential=OTHER/");
    expect(after.headers.authorization).toEqual(before.headers.authorization);
  });
});
