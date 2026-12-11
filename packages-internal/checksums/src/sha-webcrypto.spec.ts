import type { ChecksumConstructor } from "@smithy/types";
import { afterEach, describe, expect, it, vi } from "vitest";

import { toHex } from "./checksum.fixture";
import { Sha1Js } from "./submodules/sha/sha1/Sha1Js";
import { Sha1WebCrypto } from "./submodules/sha/sha1/Sha1WebCrypto";
import { Sha512Js } from "./submodules/sha/sha512/Sha512Js";
import { Sha512WebCrypto } from "./submodules/sha/sha512/Sha512WebCrypto";

const MiB = 1024 * 1024;
const KiB = 1024;
const bytes = (n: number) => Uint8Array.from({ length: n }, (_, i) => (i * 31) & 0xff);

describe.each([
  { name: "Sha1WebCrypto", WebCrypto: Sha1WebCrypto, Js: Sha1Js },
  { name: "Sha512WebCrypto", WebCrypto: Sha512WebCrypto, Js: Sha512Js },
])("$name maxPendingBytes", ({ WebCrypto, Js }) => {
  const expectedHash = async (data: Uint8Array, secret?: Uint8Array) => {
    const js = new Js(secret);
    js.update(data);
    return toHex(await js.digest());
  };

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("uses crypto.subtle below the default 8 MiB limit", async () => {
    const digest = vi.spyOn(globalThis.crypto.subtle, "digest");
    const data = bytes(8 * MiB - 1);
    const hash = new WebCrypto();
    hash.update(data);
    expect(toHex(await hash.digest())).toBe(await expectedHash(data));
    expect(digest).toHaveBeenCalledTimes(1);
  });

  it("falls back to the pure JS implementation at the default 8 MiB limit", async () => {
    const digest = vi.spyOn(globalThis.crypto.subtle, "digest");
    const data = bytes(8 * MiB);
    const hash = new WebCrypto();
    hash.update(data);
    expect(toHex(await hash.digest())).toBe(await expectedHash(data));
    expect(digest).not.toHaveBeenCalled();
  });

  it("falls back once a lower limit is reached across incremental updates", async () => {
    const digest = vi.spyOn(globalThis.crypto.subtle, "digest");
    const data = bytes(300);
    const hash = new WebCrypto(undefined, { maxPendingBytes: 200 });
    hash.update(data.subarray(0, 150));
    hash.update(data.subarray(150, 250));
    hash.update(data.subarray(250));
    expect(toHex(await hash.digest())).toBe(await expectedHash(data));
    expect(digest).not.toHaveBeenCalled();
  });

  it("keeps using crypto.subtle above 8 MiB with a higher limit", async () => {
    const digest = vi.spyOn(globalThis.crypto.subtle, "digest");
    const data = bytes(9 * MiB);
    const hash = new WebCrypto(undefined, { maxPendingBytes: Infinity });
    hash.update(data);
    expect(toHex(await hash.digest())).toBe(await expectedHash(data));
    expect(digest).toHaveBeenCalledTimes(1);
  });

  it("uses crypto.subtle just below a 192 KiB limit", async () => {
    const digest = vi.spyOn(globalThis.crypto.subtle, "digest");
    const data = bytes(192 * KiB - 1);
    const hash = new WebCrypto(undefined, { maxPendingBytes: 192 * KiB });
    hash.update(data);
    expect(toHex(await hash.digest())).toBe(await expectedHash(data));
    expect(digest).toHaveBeenCalledTimes(1);
  });

  it("falls back to the pure JS implementation at a 192 KiB limit", async () => {
    const digest = vi.spyOn(globalThis.crypto.subtle, "digest");
    const data = bytes(192 * KiB);
    const hash = new WebCrypto(undefined, { maxPendingBytes: 192 * KiB });
    hash.update(data);
    expect(toHex(await hash.digest())).toBe(await expectedHash(data));
    expect(digest).not.toHaveBeenCalled();
  });

  it("applies the limit to HMAC", async () => {
    const sign = vi.spyOn(globalThis.crypto.subtle, "sign");
    const key = bytes(32);
    const data = bytes(300);
    const hash = new WebCrypto(key, { maxPendingBytes: 200 });
    hash.update(data);
    expect(toHex(await hash.digest())).toBe(await expectedHash(data, key));
    expect(sign).not.toHaveBeenCalled();
  });

  it("keeps the configured limit after reset", async () => {
    const digest = vi.spyOn(globalThis.crypto.subtle, "digest");
    const data = bytes(300);
    const hash = new WebCrypto(undefined, { maxPendingBytes: 200 });
    hash.update(data);
    hash.reset();
    hash.update(data);
    expect(toHex(await hash.digest())).toBe(await expectedHash(data));
    expect(digest).not.toHaveBeenCalled();
  });

  it("uses the default when maxPendingBytes is explicitly undefined", async () => {
    const digest = vi.spyOn(globalThis.crypto.subtle, "digest");
    const data = bytes(300);
    const hash = new WebCrypto(undefined, { maxPendingBytes: undefined });
    hash.update(data);
    expect(toHex(await hash.digest())).toBe(await expectedHash(data));
    expect(digest).toHaveBeenCalledTimes(1);
  });

  it.each([0, -1, -8 * MiB, Number.NEGATIVE_INFINITY])(
    "falls back to the pure JS implementation on the first update with maxPendingBytes of %s",
    async (limit) => {
      const digest = vi.spyOn(globalThis.crypto.subtle, "digest");
      const data = bytes(1);
      const hash = new WebCrypto(undefined, { maxPendingBytes: limit });
      hash.update(data);
      expect(toHex(await hash.digest())).toBe(await expectedHash(data));
      expect(digest).not.toHaveBeenCalled();
    }
  );

  describe("withOptions", () => {
    it("returns a constructor that applies the options when called without them", async () => {
      const digest = vi.spyOn(globalThis.crypto.subtle, "digest");
      const data = bytes(300);
      const Configured: ChecksumConstructor = WebCrypto.withOptions({ maxPendingBytes: 200 });
      const hash = new Configured();
      hash.update(data);
      expect(toHex(await hash.digest())).toBe(await expectedHash(data));
      expect(digest).not.toHaveBeenCalled();
    });

    it("passes the secret through for HMAC", async () => {
      const key = bytes(32);
      const data = bytes(300);
      const hash = new (WebCrypto.withOptions({ maxPendingBytes: Infinity }))(key);
      hash.update(data);
      expect(toHex(await hash.digest())).toBe(await expectedHash(data, key));
    });

    it("returns instances of the class it is called on", () => {
      class Custom extends (WebCrypto as typeof Sha1WebCrypto) {}
      const hash = new (Custom.withOptions({ maxPendingBytes: 200 }))();
      expect(hash).toBeInstanceOf(Custom);
      expect(hash).toBeInstanceOf(WebCrypto);
    });
  });
});
