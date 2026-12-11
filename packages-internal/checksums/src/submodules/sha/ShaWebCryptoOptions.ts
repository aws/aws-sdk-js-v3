/**
 * Options for the WebCrypto-backed SHA checksum implementations.
 * @public
 */
export interface ShaWebCryptoOptions {
  /**
   * Maximum number of bytes to buffer for a single crypto.subtle call. Once the
   * buffered input reaches this size, hashing continues with the streaming pure JS
   * implementation, which is slower but does not hold the whole input in memory.
   *
   * Raise it when callers already hold the whole input in memory and want native
   * hashing for larger payloads. `Infinity` always uses crypto.subtle when available.
   *
   * Accepted by `Sha1WebCrypto` and `Sha512WebCrypto` only; import the class by
   * name. Platform aliases such as `Sha1` resolve to the `node:crypto`
   * implementation in Node, which streams and has no buffering limit.
   *
   * @defaultValue 8 MiB
   */
  maxPendingBytes?: number;
}

/**
 * Options with every default applied.
 * @internal
 */
export type ResolvedShaWebCryptoOptions = Required<ShaWebCryptoOptions>;

/**
 * WebCrypto digest() needs the whole message in memory at once, so by default
 * buffering stops at 8 MiB to bound memory use for large payloads.
 */
const DEFAULT_OPTIONS: ResolvedShaWebCryptoOptions = {
  maxPendingBytes: 8 * 1024 * 1024,
};

/**
 * Applies defaults to every option. Keys are resolved one by one so that an
 * explicit `undefined` still gets the default.
 * @internal
 */
export const resolveShaWebCryptoOptions = (options: ShaWebCryptoOptions = {}): ResolvedShaWebCryptoOptions => ({
  maxPendingBytes: options.maxPendingBytes ?? DEFAULT_OPTIONS.maxPendingBytes,
});
