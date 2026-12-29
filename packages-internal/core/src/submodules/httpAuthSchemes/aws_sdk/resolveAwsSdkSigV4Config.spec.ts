import type { AwsCredentialIdentityProvider } from "@smithy/types";
import { describe, expect, test as it, vi } from "vitest";

import { createCredentialRefreshProvider } from "@aws-sdk/core/client";
import { resolveAwsSdkSigV4Config } from "../index";

const START_MS = new Date("2024-01-01T00:00:00Z").getTime();

describe(resolveAwsSdkSigV4Config.name, () => {
  it("maintains object custody", () => {
    const input = {
      region: "",
      sha256: vi.fn(),
      serviceId: "",
      useFipsEndpoint: async () => false,
      useDualstackEndpoint: async () => false,
    };
    expect(resolveAwsSdkSigV4Config(input)).toBe(input);
  });

  it("should allow one argument to be passed to the resolved credentials function", async () => {
    const fn = vi.fn();

    const myCredentialsProvider: AwsCredentialIdentityProvider = async (arg) => {
      fn(arg);
      return {
        accessKeyId: "",
        secretAccessKey: "",
      };
    };

    const input = {
      credentials: myCredentialsProvider,
      region: "us-east-1",
      sha256: vi.fn(),
      serviceId: "",
      useDualstackEndpoint: async () => false,
      useFipsEndpoint: async () => false,
    };

    const config = resolveAwsSdkSigV4Config(input);

    const arg = {
      forceRefresh: true,
      a: "a",
      b: "b",
      [Math.random()]: Math.random(),
    };

    await config.credentials(arg);
    expect(fn).toHaveBeenCalledWith(expect.objectContaining(arg));
    expect(fn).toHaveBeenCalledWith({
      ...arg,
      callerClientConfig: config,
    });
  });

  it("should use a credentials getter/setter to normalize the memoization and config binding transform", async () => {
    const myCredentialsProvider: AwsCredentialIdentityProvider = async (arg) => {
      return {
        accessKeyId: "unit-test",
        secretAccessKey: "unit-test",
      };
    };

    const input = {
      credentials: myCredentialsProvider,
      region: "us-east-1",
      sha256: vi.fn(),
      serviceId: "",
      useDualstackEndpoint: async () => false,
      useFipsEndpoint: async () => false,
    };

    const config = resolveAwsSdkSigV4Config(input);

    expect(config.credentials).not.toBe(myCredentialsProvider);
    expect(config.credentials.memoized).toBe(true);
    expect(config.credentials.configBound).toBe(true);
    expect(config.credentials.attributed).toBe(true);

    // consistent getter retrieval
    expect(config.credentials).toBe(config.credentials);

    // no transform applied if set to itself.
    const snapshot = config.credentials;
    config.credentials = (() => config.credentials)();
    expect(config.credentials).toBe(snapshot);

    // re-normalizes input
    config.credentials = myCredentialsProvider;
    expect(config.credentials).not.toBe(myCredentialsProvider);
    expect(config.credentials.memoized).toBe(true);
    expect(config.credentials.configBound).toBe(true);
    expect(config.credentials.attributed).toBe(true);
    expect(await config.credentials()).toEqual({
      accessKeyId: "unit-test",
      secretAccessKey: "unit-test",
    });

    {
      // no transforms applied if they are already present according to function state variables.
      const fn = Object.assign(
        async () => {
          return {
            accessKeyId: "unit-test-2",
            secretAccessKey: "unit-test-2",
          };
        },
        {
          memoized: true,
          configBound: true,
          attributed: true,
        }
      ) as any;
      config.credentials = fn;
      expect(config.credentials).toBe(fn);
      expect(await config.credentials()).toEqual({
        accessKeyId: "unit-test-2",
        secretAccessKey: "unit-test-2",
      });
    }
  });

  it("keeps customer-provided providers on the existing client cache", async () => {
    const custom = vi.fn(async () => ({ accessKeyId: "CUSTOM", secretAccessKey: "SECRET" }));
    const config = resolveAwsSdkSigV4Config({
      credentials: custom,
      region: "us-east-1",
      sha256: vi.fn(),
      serviceId: "",
      useDualstackEndpoint: async () => false,
      useFipsEndpoint: async () => false,
    });

    await config.credentials();
    await config.credentials();

    expect(custom).toHaveBeenCalledTimes(1);
    // A customer-written function cannot invalidate, so ExpiredToken is not retried for it.
    expect((config.credentials as { invalidate?: unknown }).invalidate).toBeUndefined();
  });

  it("does not add a second cache around a lifecycle-wrapped SDK provider", async () => {
    let now = START_MS;
    const spy = vi.spyOn(Date, "now").mockImplementation(() => now);
    const source = vi.fn(async () => ({
      accessKeyId: "SDK",
      secretAccessKey: "SECRET",
      expiration: new Date(now + 6 * 3600_000),
    }));
    const sdkProvider = createCredentialRefreshProvider(source);
    const config = resolveAwsSdkSigV4Config({
      credentials: sdkProvider,
      region: "us-east-1",
      sha256: vi.fn(),
      serviceId: "",
      useDualstackEndpoint: async () => false,
      useFipsEndpoint: async () => false,
    });

    await config.credentials();
    // 30 minutes before expiry: the provider's own advisory window refreshes, but a second
    // client-side cache (5 minute window) would return the cached credentials without asking it.
    now += 6 * 3600_000 - 30 * 60_000;
    await config.credentials();

    expect(source).toHaveBeenCalledTimes(2);
    // invalidate reaches the provider's lifecycle through the client's wrappers.
    expect(typeof (config.credentials as { invalidate?: unknown }).invalidate).toBe("function");
    spy.mockRestore();
  });

  describe("signer resolution", () => {
    class LegacySigner {
      public constructor(public readonly init: Record<string, any>) {}
      public async sign<T>(request: T): Promise<T> {
        return request;
      }
    }
    class VersionedSigner extends LegacySigner {
      private static readonly initv = 2;
    }

    const resolve = (signerConstructor: typeof LegacySigner) =>
      resolveAwsSdkSigV4Config({
        credentials: async () => ({ accessKeyId: "A", secretAccessKey: "B" }),
        region: "us-west-2",
        sha256: vi.fn(),
        serviceId: "s3",
        signerConstructor,
        useDualstackEndpoint: async () => false,
        useFipsEndpoint: async () => false,
      });
    const scheme = (signingName: string) => ({
      name: "sigv4",
      signingName,
      signingRegion: "us-west-2",
      properties: {},
    });

    it("returns one signer for auth schemes of different objects when the constructor has initv 2", async () => {
      const config = resolve(VersionedSigner);
      const first = await config.signer(scheme("s3"));
      expect(await config.signer(scheme("s3express"))).toBe(first);
      expect(await config.signer()).toBe(first);
    });

    it("builds a signer on each call when the constructor has no initv", async () => {
      const config = resolve(LegacySigner);
      expect(await config.signer(scheme("s3"))).not.toBe(await config.signer(scheme("s3")));
    });

    it("builds a new signer when the signing region or name in the config changes", async () => {
      const config = resolve(VersionedSigner);
      const first = await config.signer(scheme("s3"));
      Object.assign(config, { signingRegion: "eu-west-1" });
      const second = await config.signer(scheme("s3"));
      expect(second).not.toBe(first);
      Object.assign(config, { signingName: "other" });
      expect(await config.signer(scheme("s3"))).not.toBe(second);
    });

    it("gives an initv 2 signer the live credentials and only the fixed init fields", async () => {
      const config = resolve(VersionedSigner);
      const signer = (await config.signer(scheme("s3"))) as VersionedSigner;
      expect(Object.keys(signer.init).sort()).toEqual([
        "credentials",
        "region",
        "runtime",
        "service",
        "sha256",
        "uriEscapePath",
      ]);
      config.credentials = async () => ({ accessKeyId: "NEW", secretAccessKey: "NEW" });
      expect(await signer.init.credentials()).toMatchObject({ accessKeyId: "NEW" });
    });

    it("takes the signing region and name from the auth scheme, then from the config defaults", async () => {
      const fromScheme = resolve(VersionedSigner);
      const signer = (await fromScheme.signer(scheme("s3express"))) as VersionedSigner;
      expect(signer.init).toMatchObject({ region: "us-west-2", service: "s3express" });

      const fromDefaults = resolveAwsSdkSigV4Config({
        region: "eu-west-1",
        sha256: vi.fn(),
        serviceId: "svc",
        defaultSigningName: "default-name",
        signerConstructor: VersionedSigner,
        useDualstackEndpoint: async () => false,
        useFipsEndpoint: async () => false,
      });
      const defaulted = (await fromDefaults.signer()) as VersionedSigner;
      expect(defaulted.init).toMatchObject({ region: "eu-west-1", service: "default-name" });
    });

    it("keeps a signing region and name set in the input config", async () => {
      const config = resolveAwsSdkSigV4Config({
        region: "us-west-2",
        signingRegion: "ap-south-1",
        signingName: "custom",
        sha256: vi.fn(),
        serviceId: "s3",
        signerConstructor: VersionedSigner,
        useDualstackEndpoint: async () => false,
        useFipsEndpoint: async () => false,
      });
      const signer = (await config.signer(scheme("s3"))) as VersionedSigner;
      expect(signer.init).toMatchObject({ region: "ap-south-1", service: "custom" });
    });

    it("builds a signer per call from the region info of an endpoints v1 client", async () => {
      const config = resolveAwsSdkSigV4Config({
        region: "us-west-2",
        regionInfoProvider: async () => ({ signingRegion: "eu-west-1", signingService: "svc" }) as any,
        sha256: vi.fn(),
        serviceId: "s3",
        signerConstructor: VersionedSigner,
        useDualstackEndpoint: async () => false,
        useFipsEndpoint: async () => false,
      });
      const first = (await config.signer()) as VersionedSigner;
      expect(first.init).toMatchObject({ region: "eu-west-1", service: "svc", serviceId: "s3" });
      expect(await config.signer()).not.toBe(first);
    });

    it("uses a signer supplied in the input config as is", async () => {
      const supplied = new LegacySigner({});
      const config = resolveAwsSdkSigV4Config({
        region: "us-west-2",
        signer: supplied,
        sha256: vi.fn(),
        serviceId: "s3",
        useDualstackEndpoint: async () => false,
        useFipsEndpoint: async () => false,
      });
      expect(await config.signer(scheme("s3"))).toBe(supplied);
    });

    it("gives a constructor without initv the client config", async () => {
      const config = resolve(LegacySigner);
      const signer = (await config.signer(scheme("s3"))) as LegacySigner;
      expect(signer.init.serviceId).toBe("s3");
      expect(signer.init.region).toBe("us-west-2");
    });
  });
});
