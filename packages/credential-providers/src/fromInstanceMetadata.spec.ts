import { fromInstanceMetadataSource } from "@smithy/credential-provider-imds";
import { afterEach, beforeEach, describe, expect, test as it, vi } from "vitest";

import { fromInstanceMetadata } from "./fromInstanceMetadata";

vi.mock("@smithy/credential-provider-imds", () => ({
  fromInstanceMetadataSource: vi.fn(),
}));

const START_MS = new Date("2024-01-01T00:00:00Z").getTime();

describe("fromInstanceMetadata", () => {
  type RefreshingProvider = ReturnType<typeof fromInstanceMetadata> & {
    invalidate(identity: { accessKeyId: string }): void;
    memoized?: true;
  };
  let now: number;
  const imds = vi.fn();

  beforeEach(() => {
    now = START_MS;
    vi.spyOn(Date, "now").mockImplementation(() => now);
    imds.mockReset();
    imds.mockImplementation(async () => ({
      accessKeyId: "AKID",
      secretAccessKey: "SECRET",
      expiration: new Date(now + 6 * 3600_000),
    }));
    vi.mocked(fromInstanceMetadataSource).mockReturnValue(imds);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("fetches with the init it was given and records the IMDS feature", async () => {
    const init = { timeout: 2000, maxRetries: 2 };

    const credentials = await fromInstanceMetadata(init)();

    expect(fromInstanceMetadataSource).toHaveBeenCalledWith(init);
    expect(credentials).toMatchObject({ accessKeyId: "AKID", $source: { CREDENTIALS_IMDS: "0" } });
  });

  it("caches the credentials, so a client using the provider directly doesn't call IMDS on every request", async () => {
    const provider = fromInstanceMetadata() as RefreshingProvider;

    await provider();
    await provider();

    expect(imds).toHaveBeenCalledTimes(1);
    expect(provider.memoized).toBe(true);
    expect(typeof provider.invalidate).toBe("function");
  });

  it("keeps the cached credentials when IMDS fails during a refresh", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const provider = fromInstanceMetadata();
    const first = await provider();
    now += 6 * 3600_000 - 30_000;
    imds.mockRejectedValueOnce(new Error("IMDS unavailable"));

    await expect(provider()).resolves.toBe(first);
  });
});
