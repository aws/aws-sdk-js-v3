import type { SSOClient } from "@aws-sdk/nested-clients/sso";
import { CredentialsProviderError, getProfileName, parseKnownFiles } from "@smithy/core/config";
import { afterEach, beforeEach, describe, expect, test as it, vi } from "vitest";

import { fromSSO } from "./fromSSO";
import { isSsoProfile } from "./isSsoProfile";
import { resolveSSOCredentials } from "./resolveSSOCredentials";
import { validateSsoProfile } from "./validateSsoProfile";

vi.mock("@smithy/core/config", async (importActual) => ({
  ...(await importActual<any>()),
  getProfileName: vi.fn(),
  parseKnownFiles: vi.fn(),
  loadSsoSessionData: vi.fn(),
}));
vi.mock("@aws-sdk/nested-clients/sso", () => ({
  SSOClient: vi.fn(),
}));
vi.mock("./isSsoProfile");
vi.mock("./resolveSSOCredentials");
vi.mock("./validateSsoProfile");

describe(fromSSO.name, () => {
  const mockSsoClient = {} as SSOClient;

  const mockSsoProfile = {
    ssoStartUrl: "mock_sso_start_url",
    ssoAccountId: "mock_sso_account_id",
    ssoRegion: "mock_sso_region",
    ssoRoleName: "mock_sso_role_name",
  };

  const mockCreds = {
    accessKeyId: "mockAccessKeyId",
    secretAccessKey: "mockSecretAccessKey",
  };

  const mockProfileName = "mockProfileName";

  beforeEach(() => {
    vi.mocked(resolveSSOCredentials).mockResolvedValue(mockCreds);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("returns a provider that owns the credential refresh lifecycle", () => {
    const provider = fromSSO(mockSsoProfile);

    expect((provider as any).memoized).toBe(true);
    expect(typeof (provider as any).invalidate).toBe("function");
  });

  it("keeps separate credentials per caller profile when one provider is shared", async () => {
    const ssoFields = {
      sso_start_url: "url",
      sso_account_id: "acct",
      sso_region: "us-east-1",
      sso_role_name: "role",
    };
    vi.mocked(parseKnownFiles).mockResolvedValue({ dev: ssoFields, prod: ssoFields });
    vi.mocked(getProfileName).mockImplementation(({ profile }: { profile?: string }) => profile ?? "default");
    (isSsoProfile as unknown as any).mockReturnValue(true);
    vi.mocked(validateSsoProfile).mockReturnValue(ssoFields as any);
    vi.mocked(resolveSSOCredentials).mockImplementation(async ({ profile }: any) => ({
      accessKeyId: `AKID-${profile}`,
      secretAccessKey: "SECRET",
      expiration: new Date(Date.now() + 6 * 3600_000),
    }));
    const caller = (profile: string) => ({ callerClientConfig: { profile, region: async () => "us-east-1" } });

    const provider = fromSSO();

    await expect(provider(caller("dev"))).resolves.toMatchObject({ accessKeyId: "AKID-dev" });
    await expect(provider(caller("prod"))).resolves.toMatchObject({ accessKeyId: "AKID-prod" });
    await expect(provider(caller("dev"))).resolves.toMatchObject({ accessKeyId: "AKID-dev" });
    expect(resolveSSOCredentials).toHaveBeenCalledTimes(2);
  });

  it("throws error if profile is not found", async () => {
    const mockInit = { profile: mockProfileName };
    const mockProfiles = {};
    vi.mocked(parseKnownFiles).mockResolvedValue(mockProfiles);
    vi.mocked(getProfileName).mockReturnValue(mockProfileName);
    const expectedError = new CredentialsProviderError(`Profile ${mockProfileName} was not found.`);

    try {
      await fromSSO(mockInit)();
      expect.fail(`expected ${expectedError}`);
    } catch (error) {
      expect(error).toStrictEqual(expectedError);
    }
    expect(parseKnownFiles).toHaveBeenCalledWith(mockInit);
  });

  describe("all sso* values are not set", () => {
    const mockInit = { profile: mockProfileName };
    const mockProfiles = { [mockProfileName]: mockSsoProfile };

    beforeEach(() => {
      vi.mocked(parseKnownFiles).mockResolvedValue(mockProfiles);
      vi.mocked(getProfileName).mockReturnValue(mockProfileName);
      (isSsoProfile as unknown as any).mockReturnValue(true);
    });

    afterEach(() => {
      expect(parseKnownFiles).toHaveBeenCalledWith(mockInit);
      expect(getProfileName).toHaveBeenCalledWith(mockInit);
      expect(isSsoProfile).toHaveBeenCalledWith(mockSsoProfile);
    });

    it("throws error if profile is not an Sso Profile", async () => {
      (isSsoProfile as unknown as any).mockReturnValue(false);
      const expectedError = new CredentialsProviderError(
        `Profile ${mockProfileName} is not configured with SSO credentials.`
      );

      try {
        await fromSSO(mockInit)();
        expect.fail(`expected ${expectedError}`);
      } catch (error) {
        expect(error).toStrictEqual(expectedError);
      }
    });

    it("throws error if Sso Profile validation fails", async () => {
      const expectedError = new Error("error");
      vi.mocked(validateSsoProfile).mockImplementation(() => {
        throw expectedError;
      });

      try {
        await fromSSO(mockInit)();
        expect.fail(`expected ${expectedError}`);
      } catch (error) {
        expect(error).toStrictEqual(expectedError);
      }
      expect(validateSsoProfile).toHaveBeenCalledWith(mockSsoProfile, undefined);
    });

    it("calls resolveSSOCredentials with values from validated SSO profile", async () => {
      const mockValidatedSsoProfile = {
        sso_start_url: "mock_sso_start_url",
        sso_account_id: "mock_sso_account_id",
        sso_region: "mock_sso_region",
        sso_role_name: "mock_sso_role_name",
      };
      vi.mocked(validateSsoProfile).mockReturnValue(mockValidatedSsoProfile);

      const receivedCreds = await fromSSO(mockInit)();
      expect(receivedCreds).toStrictEqual(mockCreds);
      expect(resolveSSOCredentials).toHaveBeenCalledWith({
        ssoStartUrl: mockValidatedSsoProfile.sso_start_url,
        ssoAccountId: mockValidatedSsoProfile.sso_account_id,
        ssoRegion: mockValidatedSsoProfile.sso_region,
        ssoRoleName: mockValidatedSsoProfile.sso_role_name,
        profile: mockProfileName,
        ssoSession: undefined,
        ssoClient: undefined,
        clientConfig: undefined,
      });
    });
  });

  describe("throws error if any required sso* values are not set", () => {
    it.each(["ssoStartUrl", "ssoAccountId", "ssoRegion", "ssoRoleName"])("missing '%s'", async (key) => {
      const expectedError = new CredentialsProviderError(
        'Incomplete configuration. The fromSSO() argument hash must include "ssoStartUrl",' +
          ' "ssoAccountId", "ssoRegion", "ssoRoleName"',
        { tryNextLink: false }
      );
      try {
        await fromSSO({ ...mockSsoProfile, [key]: undefined })();
        expect.fail(`expected ${expectedError}`);
      } catch (error) {
        expect(error).toStrictEqual(expectedError);
      }
    });
  });

  it("calls resolveSSOCredentials if all sso* values are set", async () => {
    const mockOptions = {
      ...mockSsoProfile,
      ssoClient: mockSsoClient,
      profile: mockProfileName,
      ssoSession: "sso-session-name",
    };
    const receivedCreds = await fromSSO(mockOptions)();
    expect(receivedCreds).toStrictEqual(mockCreds);
    expect(resolveSSOCredentials).toHaveBeenCalledWith(mockOptions);
  });

  it("tells resolveSSOCredentials whether its cached credentials are still valid", async () => {
    const mockOptions = {
      ...mockSsoProfile,
      ssoClient: mockSsoClient,
      profile: mockProfileName,
      ssoSession: "sso-session-name",
    };
    vi.mocked(resolveSSOCredentials).mockResolvedValue({
      ...mockCreds,
      expiration: new Date(Date.now() + 3600_000),
    });
    const provider = fromSSO(mockOptions);
    await provider();
    expect(resolveSSOCredentials).toHaveBeenLastCalledWith(
      expect.objectContaining({ cachedCredentialsValid: undefined })
    );

    await provider({ forceRefresh: true } as Parameters<typeof provider>[0]);

    expect(resolveSSOCredentials).toHaveBeenLastCalledWith(expect.objectContaining({ cachedCredentialsValid: true }));
  });
});
