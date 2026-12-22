import { hasOwn } from "@aws-sdk/core/util";

import type { S3ExpressIdentityCacheEntry } from "./S3ExpressIdentityCacheEntry";

/**
 * @internal
 *
 * Stores identities by key.
 */
export class S3ExpressIdentityCache {
  private lastPurgeTime = Date.now();

  public static EXPIRED_CREDENTIAL_PURGE_INTERVAL_MS = 30_000;

  public constructor(private data: Record<string, S3ExpressIdentityCacheEntry> = {}) {}

  public get(key: string): undefined | S3ExpressIdentityCacheEntry {
    const entry: S3ExpressIdentityCacheEntry = this.data[key];
    if (!entry) {
      return;
    }

    return entry;
  }

  public set(key: string, entry: S3ExpressIdentityCacheEntry): S3ExpressIdentityCacheEntry {
    this.data[key] = entry;
    return entry;
  }

  public delete(key: string) {
    delete this.data[key];
  }

  public clear(): void {
    this.data = {};
  }

  public purgeExpired(): Promise<void> {
    const now = Date.now();
    if (this.lastPurgeTime + S3ExpressIdentityCache.EXPIRED_CREDENTIAL_PURGE_INTERVAL_MS > now) {
      return Promise.resolve();
    }

    // Limits purges to once per interval.
    this.lastPurgeTime = now;

    // Do not await in this method because a pending entry may itself be waiting on this purge.
    const data = this.data;
    for (const key in data) {
      if (!hasOwn(data, key)) {
        continue;
      }
      const entry = data[key];
      if (entry.isRefreshing) {
        continue;
      }
      const credential = entry.settledIdentity;
      if (credential?.expiration && credential.expiration.getTime() < now) {
        delete data[key];
      }
    }
    return Promise.resolve();
  }
}
