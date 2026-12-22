import type { S3ExpressIdentity } from "../interfaces/S3ExpressIdentity";

/**
 * @internal
 */
export class S3ExpressIdentityCacheEntry {
  /**
   * Resolved identity, or undefined while pending or if the promise rejected.
   * Reading this does not update `accessed`.
   */
  public settledIdentity: S3ExpressIdentity | undefined;

  /**
   * @param identity - stored identity.
   * @param accessed - timestamp of last access in epoch ms.
   * @param isRefreshing - this key is currently in the process of being refreshed (background).
   */
  public constructor(
    private _identity: Promise<S3ExpressIdentity>,
    public isRefreshing = false,
    public accessed = Date.now()
  ) {
    _identity
      .then((identity) => {
        this.settledIdentity = identity;
      })
      .catch(() => {
        // rejected: leave undefined. The caller of .identity sees the rejection.
      });
  }

  public get identity() {
    this.accessed = Date.now();
    return this._identity;
  }
}
