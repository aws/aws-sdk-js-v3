import { concatBytes, toUint8Array } from "@smithy/core/serde";
import type { Checksum, SourceData } from "@smithy/types";

import {
  type ResolvedShaWebCryptoOptions,
  resolveShaWebCryptoOptions,
  type ShaWebCryptoOptions,
} from "../ShaWebCryptoOptions";
import { Sha512Js } from "./Sha512Js";

const { digest, sign, importKey } = globalThis?.crypto?.subtle ?? ({} as SubtleCrypto);
const subtle: SubtleCrypto | undefined =
  typeof digest === "function" && typeof sign === "function" && typeof importKey === "function"
    ? globalThis.crypto.subtle
    : undefined;

const BLOCK_SIZE = 128;

/**
 * SHA-512 using the Web Crypto API (crypto.subtle) when available,
 * falling back to the pure JS implementation.
 *
 * Caution: WebCrypto digest() needs the whole message at once, so data is
 * buffered until `maxPendingBytes` (default 8 MiB), then streamed through Sha512Js instead.
 * @public
 */
export class Sha512WebCrypto implements Checksum {
  public readonly digestLength = 64 as const;
  private readonly secret?: Uint8Array;
  private pending: Uint8Array[] = [];
  private pendingBytes = 0;
  private fallback?: Sha512Js;
  private finished = false;
  private readonly options: ResolvedShaWebCryptoOptions;

  /**
   * Returns a constructor that applies `options` to every instance, for callers
   * that construct checksums themselves with only a secret, such as the
   * `checksumAlgorithms` client config:
   *
   * ```ts
   * new S3Client({
   *   checksumAlgorithms: { SHA512: Sha512WebCrypto.withOptions({ maxPendingBytes: 64 * 1024 * 1024 }) },
   * });
   * ```
   */
  public static withOptions(options: ShaWebCryptoOptions): new (secret?: SourceData) => Sha512WebCrypto {
    const resolved = resolveShaWebCryptoOptions(options);
    return class extends this {
      public constructor(secret?: SourceData) {
        super(secret, resolved);
      }
    };
  }

  public constructor(secret?: SourceData, options?: ShaWebCryptoOptions) {
    this.options = resolveShaWebCryptoOptions(options);
    if (secret !== undefined) {
      const key = toUint8Array(secret);
      // WHY: WebCrypto rejects zero-length HMAC keys; HMAC zero-pads keys to the block size, so a zero block is equivalent.
      this.secret = key.byteLength === 0 ? new Uint8Array(BLOCK_SIZE) : key;
    }
    if (!subtle) {
      this.fallback = new Sha512Js(secret);
    }
  }

  public update(data: Uint8Array): void {
    if (this.finished) {
      throw new Error("Attempted to update an already finished HMAC.");
    }
    if (this.fallback) {
      this.fallback.update(data);
      return;
    }

    this.pending.push(data.slice());
    this.pendingBytes += data.byteLength;

    if (this.pendingBytes >= this.options.maxPendingBytes) {
      this.switchToFallback();
    }
  }

  public async digest(): Promise<Uint8Array> {
    if (this.fallback) {
      return this.fallback.digest();
    }
    if (this.secret && this.finished) {
      throw new Error("Attempted to digest an already finished HMAC.");
    }

    const data = concatBytes(this.pending);
    if (this.secret) {
      this.finished = true;
      const key = await subtle!.importKey(
        "raw",
        this.secret as Uint8Array<ArrayBuffer>,
        { name: "HMAC", hash: "SHA-512" },
        false,
        ["sign"]
      );
      const sig = await subtle!.sign("HMAC", key, data as Uint8Array<ArrayBuffer>);
      return new Uint8Array(sig);
    }

    const hash = await subtle!.digest("SHA-512", data as Uint8Array<ArrayBuffer>);
    return new Uint8Array(hash);
  }

  public reset(): void {
    this.pending = [];
    this.pendingBytes = 0;
    this.finished = false;
    if (subtle) {
      this.fallback = undefined;
    } else {
      this.fallback = new Sha512Js(this.secret);
    }
  }

  private switchToFallback(): void {
    const sha512Js = new Sha512Js(this.secret);
    for (const chunk of this.pending) {
      sha512Js.update(chunk);
    }
    this.fallback = sha512Js;
    this.pending = [];
    this.pendingBytes = 0;
  }
}
