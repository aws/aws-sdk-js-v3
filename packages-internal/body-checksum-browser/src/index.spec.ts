import { Sha256 } from "@smithy/core/checksum";
import { HttpRequest } from "@smithy/core/protocols";
import { fromUtf8 } from "@smithy/core/serde";
import { Readable } from "node:stream";
import { describe, expect, test as it } from "vitest";

import { bodyChecksumGenerator } from ".";

describe("bodyChecksumGenerator for browser", () => {
  const sharedRequest = {
    method: "POST",
    protocol: "https:",
    path: "/",
    headers: {},
    hostname: "foo.us-east-1.amazonaws.com",
  };
  const options = {
    sha256: Sha256,
    utf8Decoder: fromUtf8,
  };

  it("will calculate sha256 hashes when request body is a blob", async () => {
    const data = new Uint8Array(5767168);
    const blob = new Blob([data]);

    const request = new HttpRequest({
      ...sharedRequest,
      body: blob,
    });

    const [contentHash, treeHash] = await bodyChecksumGenerator(request, options);

    expect(contentHash).toBe("733cf513448ce6b20ad1bc5e50eb27c06aefae0c320713a5dd99f4e51bc1ca60");
    expect(treeHash).toBe("a3a82dbe3644dd6046be472f2e3ec1f8ef47f8f3adb86d0de4de7a254f255455");
  });

  it("will calculate sha256 hashes when request body is a string", async () => {
    const request = new HttpRequest({
      ...sharedRequest,
      body: "bar",
    });

    const [contentHash, treeHash] = await bodyChecksumGenerator(request, options);

    expect(contentHash).toBe("fcde2b2edba56bf408601fb721fe9b5c338d10ee429ea04fae5511b68fbf8fb9");
    expect(treeHash).toBe("fcde2b2edba56bf408601fb721fe9b5c338d10ee429ea04fae5511b68fbf8fb9");
  });

  it.each([
    ["Uint8Array", () => new Uint8Array([98, 97, 114])],
    ["Uint8Array subclass", () => new (class extends Uint8Array {})([98, 97, 114])],
    ["ArrayBuffer", () => new Uint8Array([98, 97, 114]).buffer],
    ["view with byteOffset", () => new Uint8Array([0, 98, 97, 114, 0]).subarray(1, 4)],
  ])("will calculate the same sha256 hashes as a string when request body is a %s", async (_, makeBody) => {
    const request = new HttpRequest({
      ...sharedRequest,
      body: makeBody(),
    });

    const [contentHash, treeHash] = await bodyChecksumGenerator(request, options);

    expect(contentHash).toBe("fcde2b2edba56bf408601fb721fe9b5c338d10ee429ea04fae5511b68fbf8fb9");
    expect(treeHash).toBe("fcde2b2edba56bf408601fb721fe9b5c338d10ee429ea04fae5511b68fbf8fb9");
  });

  it("will reject when request body is a non-blob stream", async () => {
    const request = new HttpRequest({
      ...sharedRequest,
      body: new Readable(),
    });

    await expect(bodyChecksumGenerator(request, options)).rejects.toThrow(
      "Unable to calculate checksum for a stream, buffer into a Blob, Uint8Array, or string first."
    );
  });
});
