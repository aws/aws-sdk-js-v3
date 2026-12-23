import { toBase64, toUint8Array } from "@smithy/core/serde";
import { describe, expect, it } from "vitest";

import { CrtCrc64Nvme } from "./CrtCrc64Nvme";

describe(CrtCrc64Nvme.name, () => {
  it("should return checksum for empty string if digest is called before update", async () => {
    const crc64 = new CrtCrc64Nvme();
    const digest = await crc64.digest();
    expect(toBase64(digest)).toEqual("AAAAAAAAAAA=");
  });

  it.each([
    ["", "AAAAAAAAAAA="],
    ["abc", "BeXKuz/B+us="],
    ["Hello world", "OOJZ0D8xKts="],
  ])(`crc64-nvme for "%s" is "%s"`, async (input, output) => {
    const crc64 = new CrtCrc64Nvme();
    crc64.update(new TextEncoder().encode(input));
    const digest = await crc64.digest();
    expect(toBase64(digest)).toEqual(output);
  });

  it("returns the full digest when digest() is hot", async () => {
    const input = new TextEncoder().encode("123456789");
    let wrong = 0;
    for (let i = 0; i < 100_000; i++) {
      const crc64 = new CrtCrc64Nvme();
      crc64.update(input);
      if (toBase64(await crc64.digest()) !== "rosUhgp5mIg=") {
        wrong++;
      }
    }
    expect(wrong).toBe(0);
  });
});

/**
 * See https://github.com/aws/aws-sdk-js-v3/issues/8513
 */
describe("toUint8Array with a DataView field on Node.js 24", () => {
  class Holder {
    private view = new DataView(new ArrayBuffer(8));
    bytes() {
      return toUint8Array(this.view);
    }
  }

  const [major, minor] = process.versions.node.split(".").map(Number);
  const inKnownBuggyRange = major === 24 && minor <= 24;

  it.skipIf(!inKnownBuggyRange).fails("returns 8 bytes", () => {
    let empty = 0;
    for (let i = 0; i < 200_000; i++) {
      if (new Holder().bytes().length !== 8) {
        empty++;
      }
    }
    expect(empty).toBe(0);
  });
});
