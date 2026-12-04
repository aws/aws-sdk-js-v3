import { createCredentialRefreshProvider } from "@aws-sdk/core/client";
import { CredentialsProviderError } from "@smithy/core/config";
import {
  ENV_CMDS_FULL_URI,
  ENV_CMDS_RELATIVE_URI,
  fromContainerMetadata,
  fromInstanceMetadataSource,
} from "@smithy/credential-provider-imds";
import { afterEach, beforeEach, describe, expect, test as it, vi } from "vitest";

import { ENV_IMDS_DISABLED, remoteProvider } from "./remoteProvider";

const START_MS = new Date("2024-01-01T00:00:00Z").getTime();

vi.mock("@smithy/credential-provider-imds");

const ORIGINAL_ENV = process.env;
const mockInit = { timeout: 10000, maxRetries: 5 };
const mockCredsFromContainer = {
  accessKeyId: "mockContainerAccessKeyId",
  secretAccessKey: "mockContainerSecretAccessKey",
};
const mockSourceCredsFromInstanceMetadata = {
  accessKeyId: "mockInstanceMetadataAccessKeyId",
  secretAccessKey: "mockInstanceMetadataSecretAccessKey",
};
const mockFromHttp = vi.fn().mockReturnValue(async () => mockCredsFromContainer);

const sampleFullUri = "http://localhost";
const sampleRelativeUri = "/";
vi.mock("@aws-sdk/credential-provider-http", () => ({
  fromHttp: mockFromHttp,
  default: {
    fromHttp: mockFromHttp,
  },
}));

describe(remoteProvider.name, () => {
  beforeEach(() => {
    process.env = {
      ...ORIGINAL_ENV,
      [ENV_CMDS_RELATIVE_URI]: undefined,
      [ENV_CMDS_FULL_URI]: undefined,
      [ENV_IMDS_DISABLED]: undefined,
    };

    vi.mocked(fromContainerMetadata).mockReturnValue(async () => mockCredsFromContainer);
    vi.mocked(fromInstanceMetadataSource).mockReturnValue(async () => mockSourceCredsFromInstanceMetadata);
  });

  afterEach(() => {
    process.env = ORIGINAL_ENV;
    vi.clearAllMocks();
    vi.restoreAllMocks();
  });

  it(`returns fromContainerMetadata if env[${ENV_CMDS_RELATIVE_URI}] is set`, async () => {
    process.env[ENV_CMDS_RELATIVE_URI] = sampleRelativeUri;
    const receivedCreds = await (await remoteProvider(mockInit))();
    expect(receivedCreds).toStrictEqual(mockCredsFromContainer);
    expect(mockFromHttp).toHaveBeenCalledWith(mockInit);
    expect(fromContainerMetadata).toHaveBeenCalledWith(mockInit);
    expect(fromInstanceMetadataSource).not.toHaveBeenCalled();
  });

  it(`returns fromContainerMetadata if env[${ENV_CMDS_FULL_URI}] is set`, async () => {
    process.env[ENV_CMDS_FULL_URI] = sampleFullUri;
    const receivedCreds = await (await remoteProvider(mockInit))();
    expect(receivedCreds).toStrictEqual(mockCredsFromContainer);
    expect(mockFromHttp).toHaveBeenCalledWith(mockInit);
    expect(fromContainerMetadata).toHaveBeenCalledWith(mockInit);
    expect(fromInstanceMetadataSource).not.toHaveBeenCalled();
  });

  it("uses one refresh owner for HTTP credentials, so invalidation contacts the source", async () => {
    vi.spyOn(Date, "now").mockReturnValue(START_MS);
    process.env[ENV_CMDS_FULL_URI] = sampleFullUri;
    let sequence = 0;
    const source = vi.fn(async () => ({
      accessKeyId: `AKID-${++sequence}`,
      secretAccessKey: "SECRET",
      expiration: new Date(Date.now() + 6 * 3600_000),
    }));
    mockFromHttp.mockReturnValueOnce(createCredentialRefreshProvider(source));
    const provider = (await remoteProvider(mockInit)) as Awaited<ReturnType<typeof remoteProvider>> & {
      invalidate(identity: { accessKeyId: string }): void;
    };

    await expect(provider()).resolves.toMatchObject({ accessKeyId: "AKID-1" });
    provider.invalidate({ accessKeyId: "AKID-1" });
    await expect(provider()).resolves.toMatchObject({ accessKeyId: "AKID-2" });

    expect(source).toHaveBeenCalledTimes(2);
    vi.mocked(Date.now).mockRestore();
  });

  it(`throws if env['${ENV_IMDS_DISABLED}'] is set`, async () => {
    process.env[ENV_IMDS_DISABLED] = "1";
    const expectedError = new CredentialsProviderError("EC2 Instance Metadata Service access disabled");
    try {
      await (
        await remoteProvider(mockInit)
      )();
      expect.fail(`expectedError ${expectedError}`);
    } catch (error) {
      expect(error).toStrictEqual(expectedError);
    }
    expect(mockFromHttp).not.toHaveBeenCalled();
    expect(fromContainerMetadata).not.toHaveBeenCalled();
    expect(fromInstanceMetadataSource).not.toHaveBeenCalled();
  });

  it("returns instance metadata credentials if environment variables are not set", async () => {
    const receivedCreds = await (await remoteProvider(mockInit))();
    expect(receivedCreds).toStrictEqual(mockSourceCredsFromInstanceMetadata);
    expect(fromInstanceMetadataSource).toHaveBeenCalledWith(mockInit);
    expect(fromContainerMetadata).not.toHaveBeenCalled();
    expect(mockFromHttp).not.toHaveBeenCalled();
  });

  describe("instance metadata credentials", () => {
    type RefreshingProvider = Awaited<ReturnType<typeof remoteProvider>> & {
      invalidate(identity: { accessKeyId: string }): void;
      memoized?: true;
    };
    let now: number;
    let sequence: number;
    const imds = vi.fn();
    const imdsCredentials = (accessKeyId = `AKID-${++sequence}`) => ({
      accessKeyId,
      secretAccessKey: "SECRET",
      expiration: new Date(now + 6 * 3600_000),
    });
    const createProvider = async () => (await remoteProvider(mockInit)) as RefreshingProvider;

    beforeEach(() => {
      now = START_MS;
      sequence = 0;
      vi.spyOn(Date, "now").mockImplementation(() => now);
      vi.spyOn(Math, "random").mockReturnValue(0.5);
      vi.spyOn(console, "warn").mockImplementation(() => {});
      imds.mockReset();
      imds.mockImplementation(async () => imdsCredentials());
      vi.mocked(fromInstanceMetadataSource).mockReturnValue(imds);
    });

    it("caches the credentials and supports invalidation", async () => {
      const provider = await createProvider();

      await provider();
      await provider();

      expect(imds).toHaveBeenCalledTimes(1);
      expect(provider.memoized).toBe(true);
      expect(typeof provider.invalidate).toBe("function");
    });

    it("refreshes after a service rejects the credentials", async () => {
      const provider = await createProvider();
      await expect(provider()).resolves.toMatchObject({ accessKeyId: "AKID-1" });

      provider.invalidate({ accessKeyId: "AKID-1" });

      await expect(provider()).resolves.toMatchObject({ accessKeyId: "AKID-2" });
      expect(imds).toHaveBeenCalledTimes(2);
    });

    it("keeps the cached credentials, with their real expiration, when IMDS fails", async () => {
      const provider = await createProvider();
      const first = await provider();
      now += 6 * 3600_000 - 30_000;
      imds.mockRejectedValueOnce(new Error("IMDS unavailable"));

      await expect(provider()).resolves.toBe(first);
      expect(first.expiration).toEqual(new Date(START_MS + 6 * 3600_000));
    });

    it("backs off after IMDS returns the rejected credentials again", async () => {
      const provider = await createProvider();
      await provider();
      imds.mockImplementation(async () => imdsCredentials("AKID-1"));
      provider.invalidate({ accessKeyId: "AKID-1" });

      await provider();
      await provider();

      // One call for the refresh that got the same key. The second call is inside the backoff.
      expect(imds).toHaveBeenCalledTimes(2);
    });
  });
});
