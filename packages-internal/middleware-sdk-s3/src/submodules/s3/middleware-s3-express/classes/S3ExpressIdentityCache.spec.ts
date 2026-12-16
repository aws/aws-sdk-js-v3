import { afterEach, describe, expect, test as it, vi } from "vitest";

import { S3ExpressIdentityCache } from "./S3ExpressIdentityCache";
import { S3ExpressIdentityCacheEntry } from "./S3ExpressIdentityCacheEntry";

describe(S3ExpressIdentityCache.name, () => {
  const s3ExpressCredentials = {
    accessKeyId: "MOCK_S3_EXPRESS_ACCESS_KEY_ID",
    secretAccessKey: "MOCK_S3_EXPRESS_SECRET_ACCESS_KEY",
    sessionToken: "MOCK_S3_EXPRESS_SESSION_TOKEN",
    expiration: new Date(Date.now() + 10_000),
  };

  afterEach(() => {
    S3ExpressIdentityCache.EXPIRED_CREDENTIAL_PURGE_INTERVAL_MS = 30_000;
  });

  it("can set, get, and delete entries", async () => {
    const cache = new S3ExpressIdentityCache();
    const entry = new S3ExpressIdentityCacheEntry(Promise.resolve(s3ExpressCredentials));

    cache.set("abc", entry);
    expect(await cache.get("abc")?.identity).toEqual(s3ExpressCredentials);

    cache.delete("abc");
    expect(cache.get("abc")).toBeUndefined();

    cache.set("abc", entry);
    cache.clear();
    expect(cache.get("abc")).toBeUndefined();
  });

  it("can purge expired entries", async () => {
    const expiredCredentials = {
      accessKeyId: "MOCK_S3_EXPRESS_ACCESS_KEY_ID",
      secretAccessKey: "MOCK_S3_EXPRESS_SECRET_ACCESS_KEY",
      sessionToken: "MOCK_S3_EXPRESS_SESSION_TOKEN",
      expiration: new Date(Date.now() - 1_000),
    };

    const cache = new S3ExpressIdentityCache();
    const entry = new S3ExpressIdentityCacheEntry(Promise.resolve(s3ExpressCredentials));
    const expiredEntry = new S3ExpressIdentityCacheEntry(Promise.resolve(expiredCredentials));

    cache.set("abc", entry);
    cache.set("expired", expiredEntry);
    expect(await cache.get("abc")?.identity).toEqual(s3ExpressCredentials);
    expect(await cache.get("expired")?.identity).toEqual(expiredCredentials);

    S3ExpressIdentityCache.EXPIRED_CREDENTIAL_PURGE_INTERVAL_MS = -10;
    await cache.purgeExpired();
    expect(await cache.get("abc")?.identity).toEqual(s3ExpressCredentials);
    expect(cache.get("expired")).toBeUndefined();
  });

  it("does not wait on pending entries when purging", async () => {
    const cache = new S3ExpressIdentityCache();
    const pendingEntry = new S3ExpressIdentityCacheEntry(new Promise(() => {}));
    cache.set("pending", pendingEntry);

    S3ExpressIdentityCache.EXPIRED_CREDENTIAL_PURGE_INTERVAL_MS = -10;
    const TIMEOUT = Symbol("timeout");
    const result = await Promise.race([cache.purgeExpired(), new Promise((r) => setTimeout(() => r(TIMEOUT), 1000))]);
    expect(result).not.toBe(TIMEOUT);
    expect(cache.get("pending")).toBe(pendingEntry);
  });

  it("purges at most once per interval", async () => {
    const realNow = Date.now.bind(Date);
    const cache = new S3ExpressIdentityCache();
    const dateNow = vi.spyOn(Date, "now").mockImplementation(() => realNow() + 60_000);
    try {
      const expired = () => ({ ...s3ExpressCredentials, expiration: new Date(realNow() - 1_000) });

      const first = cache.set("first", new S3ExpressIdentityCacheEntry(Promise.resolve(expired())));
      await first.identity;
      await cache.purgeExpired();
      expect(cache.get("first")).toBeUndefined();

      const second = cache.set("second", new S3ExpressIdentityCacheEntry(Promise.resolve(expired())));
      await second.identity;
      await cache.purgeExpired();
      expect(cache.get("second")).toBe(second);
    } finally {
      dateNow.mockRestore();
    }
  });
});
