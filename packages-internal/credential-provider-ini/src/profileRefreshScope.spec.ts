import { describe, expect, it } from "vitest";

import { CREDENTIAL_REFRESH_SOURCES, getProfileCredentialSource } from "./resolveProfileData";

describe("CREDENTIAL_REFRESH_SOURCES", () => {
  const usesRefreshLifecycle = (profile: Parameters<typeof getProfileCredentialSource>[0]) =>
    CREDENTIAL_REFRESH_SOURCES.has(getProfileCredentialSource(profile, "test"));

  it.each([
    ["AssumeRole", { role_arn: "arn:aws:iam::123456789012:role/Test", source_profile: "source" }],
    ["web identity", { role_arn: "arn:aws:iam::123456789012:role/Test", web_identity_token_file: "/token" }],
    ["SSO", { sso_session: "dev", sso_account_id: "123456789012", sso_role_name: "Role" }],
    ["Login", { login_session: "session" }],
    ["credential daemon", { credential_daemon: "dev" }],
    [
      "credential daemon with static credentials",
      { credential_daemon: "dev", aws_access_key_id: "AKID", aws_secret_access_key: "SECRET" },
    ],
    [
      "credential daemon with credential_process",
      { credential_daemon: "dev", credential_process: "/bin/get-credentials" },
    ],
    [
      "credential daemon for SSO",
      { credential_daemon: "work", sso_session: "work", sso_account_id: "123456789012", sso_role_name: "Role" },
    ],
  ])("puts %s in the credential refresh lifecycle", (_label, profile) => {
    expect(usesRefreshLifecycle(profile)).toBe(true);
  });

  it.each([
    ["static credentials", { aws_access_key_id: "AKID", aws_secret_access_key: "SECRET" }],
    ["credential_process", { credential_process: "/bin/get-credentials" }],
    ["an unknown profile", { region: "us-west-2" }],
    ["a missing profile", undefined],
  ])("keeps %s on existing behavior", (_label, profile) => {
    expect(usesRefreshLifecycle(profile)).toBe(false);
  });

  it("uses AssumeRole precedence when a profile also contains static credentials", () => {
    const profile = {
      role_arn: "arn:aws:iam::123456789012:role/Test",
      source_profile: "source",
      aws_access_key_id: "AKID",
      aws_secret_access_key: "SECRET",
    };

    expect(usesRefreshLifecycle(profile)).toBe(true);
  });

  it.each([
    ["the credential daemon", { credential_daemon: "dev" }, "daemon"],
    [
      "the credential daemon over static credentials",
      { credential_daemon: "dev", aws_access_key_id: "A", aws_secret_access_key: "S" },
      "daemon",
    ],
    [
      "the credential daemon over credential_process",
      { credential_daemon: "dev", credential_process: "/bin/x" },
      "daemon",
    ],
    [
      "the credential daemon over role_arn, which it rejects",
      { credential_daemon: "dev", role_arn: "arn:aws:iam::123456789012:role/R", source_profile: "s" },
      "daemon",
    ],
    [
      "static credentials for an SSO daemon profile with neither sso_account_id nor sso_role_name",
      { credential_daemon: "work", sso_session: "work", aws_access_key_id: "A", aws_secret_access_key: "S" },
      "static",
    ],
  ] as const)("selects %s", (_label, profile, source) => {
    expect(getProfileCredentialSource(profile, "test")).toBe(source);
  });
});
