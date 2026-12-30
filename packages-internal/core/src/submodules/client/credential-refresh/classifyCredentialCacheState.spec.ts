import { describe, expect, it } from "vitest";

import { classifyCredentialCacheState } from "./classifyCredentialCacheState";

const NOW_MS = new Date("2024-01-01T00:00:00Z").getTime();
const WINDOWS = { advisoryWindow: 300_000, mandatoryWindow: 60_000 };

const credentialsExpiringIn = (remainingMs: number) => ({
  accessKeyId: "AKID",
  secretAccessKey: "secret",
  expiration: new Date(NOW_MS + remainingMs),
});

describe(classifyCredentialCacheState.name, () => {
  it("returns none when no credentials have been obtained", () => {
    expect(classifyCredentialCacheState(undefined, NOW_MS, WINDOWS)).toBe("none");
  });

  it("returns valid for credentials with no expiration", () => {
    const credentials = { accessKeyId: "AKID", secretAccessKey: "secret" };
    expect(classifyCredentialCacheState(credentials, NOW_MS, WINDOWS)).toBe("valid");
  });

  it("returns valid outside the advisory window", () => {
    expect(classifyCredentialCacheState(credentialsExpiringIn(3_600_000), NOW_MS, WINDOWS)).toBe("valid");
  });

  it("returns advisory within the advisory window", () => {
    expect(classifyCredentialCacheState(credentialsExpiringIn(120_000), NOW_MS, WINDOWS)).toBe("advisory");
  });

  it("returns mandatory within the mandatory window", () => {
    expect(classifyCredentialCacheState(credentialsExpiringIn(30_000), NOW_MS, WINDOWS)).toBe("mandatory");
  });

  it("returns expired at or past the expiration time", () => {
    expect(classifyCredentialCacheState(credentialsExpiringIn(0), NOW_MS, WINDOWS)).toBe("expired");
    expect(classifyCredentialCacheState(credentialsExpiringIn(-30_000), NOW_MS, WINDOWS)).toBe("expired");
  });

  it("returns expired for an unparseable expiration instead of valid forever", () => {
    const credentials = {
      accessKeyId: "AKID",
      secretAccessKey: "secret",
      expiration: new Date("not-a-date"),
    };
    expect(classifyCredentialCacheState(credentials, NOW_MS, WINDOWS)).toBe("expired");
  });
});
