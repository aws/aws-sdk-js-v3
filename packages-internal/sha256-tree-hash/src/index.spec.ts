import { Sha256 } from "@smithy/core/checksum";
import { toHex } from "@smithy/core/serde";
import { fromUtf8 } from "@smithy/core/serde";
import { describe, expect, test as it } from "vitest";

import { TreeHash } from "./index";

describe("ChecksumGenerator", () => {
  it("computes tree hashes of string bodies", async () => {
    const treeHash = new TreeHash(Sha256, fromUtf8);
    treeHash.update("bar");
    const results = await treeHash.digest();
    expect(toHex(results)).toEqual("fcde2b2edba56bf408601fb721fe9b5c338d10ee429ea04fae5511b68fbf8fb9");
  });

  it("computes tree hashes of Uint8Array bodies < 1 MB", async () => {
    const treeHash = new TreeHash(Sha256, fromUtf8);
    treeHash.update(fromUtf8("bar"));
    const results = await treeHash.digest();
    expect(toHex(results)).toEqual("fcde2b2edba56bf408601fb721fe9b5c338d10ee429ea04fae5511b68fbf8fb9");
  });

  it("computes tree hashes of bodies > 1 MB", async () => {
    const treeHash = new TreeHash(Sha256, fromUtf8);
    const payload = new Uint8Array(1024 * 1024 * 5.5);
    payload.fill(0);

    treeHash.update(payload);
    const results = await treeHash.digest();

    expect(toHex(results)).toEqual("a3a82dbe3644dd6046be472f2e3ec1f8ef47f8f3adb86d0de4de7a254f255455");
  });

  it("computes tree hashes of bodies = 1 MB", async () => {
    const treeHash = new TreeHash(Sha256, fromUtf8);
    const payload = new Uint8Array(1024 * 1024);
    payload.fill(0);

    treeHash.update(payload);
    const results = await treeHash.digest();

    expect(toHex(results)).toEqual("30e14955ebf1352266dc2ff8067e68104607e750abb9d3b36582b8af909fcb58");
  });

  it("computes tree hashes of chunked bodies", async () => {
    const treeHash = new TreeHash(Sha256, fromUtf8);
    const payload = new Uint8Array(1024 * 1024 * 5.5);
    payload.fill(0);

    for (let i = 0; i < payload.byteLength; i += 1024 * 1024) {
      treeHash.update(payload.subarray(i, i + Math.min(1024 * 1024, payload.byteLength)));
    }
    const results = await treeHash.digest();

    expect(toHex(results)).toEqual("a3a82dbe3644dd6046be472f2e3ec1f8ef47f8f3adb86d0de4de7a254f255455");
  });

  it("computes tree hash for empty input without updates", async () => {
    const treeHash = new TreeHash(Sha256, fromUtf8);
    const results = await treeHash.digest();
    expect(toHex(results)).toEqual("e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855");
  });

  it("computes tree hash for empty string and empty Uint8Array inputs", async () => {
    const emptySha256 = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";

    const stringTreeHash = new TreeHash(Sha256, fromUtf8);
    stringTreeHash.update("");
    expect(toHex(await stringTreeHash.digest())).toEqual(emptySha256);

    const bytesTreeHash = new TreeHash(Sha256, fromUtf8);
    bytesTreeHash.update(new Uint8Array(0));
    expect(toHex(await bytesTreeHash.digest())).toEqual(emptySha256);
    // Subsequent digest after reset state hashes empty input consistently
    expect(toHex(await bytesTreeHash.digest())).toEqual(emptySha256);
  });
});
