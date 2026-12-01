// smithy-typescript generated code
import { SnapshotRunner } from "@smithy/snapshot-testing";
import { join } from "node:path";
import { describe, expect, test as it, vi } from "vitest";

import {
  AssumeRole$,
  AssumeRoleCommand,
  AssumeRoleWithSAML$,
  AssumeRoleWithSAMLCommand,
  AssumeRoleWithWebIdentity$,
  AssumeRoleWithWebIdentityCommand,
  AssumeRoot$,
  AssumeRootCommand,
  DecodeAuthorizationMessage$,
  DecodeAuthorizationMessageCommand,
  ExpiredTokenException$,
  ExpiredTradeInTokenException$,
  GetAccessKeyInfo$,
  GetAccessKeyInfoCommand,
  GetCallerIdentity$,
  GetCallerIdentityCommand,
  GetCertificate$,
  GetCertificateCommand,
  GetDelegatedAccessToken$,
  GetDelegatedAccessTokenCommand,
  GetFederationToken$,
  GetFederationTokenCommand,
  GetScopedCredentials$,
  GetScopedCredentialsCommand,
  GetSessionToken$,
  GetSessionTokenCommand,
  GetTrustBundles$,
  GetTrustBundlesCommand,
  GetWebIdentityToken$,
  GetWebIdentityTokenCommand,
  IDPCommunicationErrorException$,
  IDPRejectedClaimException$,
  InsufficientSessionLifetimeException$,
  InvalidAttestationDocumentException$,
  InvalidAuthorizationMessageException$,
  InvalidContextAssertionException$,
  InvalidIdentityTokenException$,
  InvalidSubjectCredentialsException$,
  InvalidWorkloadIdentityConfigurationException$,
  IssueWorkloadIdentityContext$,
  IssueWorkloadIdentityContextCommand,
  JWTPayloadSizeExceededException$,
  MalformedCertificateSigningRequestException$,
  MalformedPolicyDocumentException$,
  OutboundWebIdentityFederationDisabledException$,
  PackedPolicyTooLargeException$,
  RegionalSignerUnavailableException$,
  RegionDisabledException$,
  ResourceNotFoundException$,
  SessionDurationEscalationException$,
  SignerNotConfiguredException$,
  STSClient,
} from "../src";

vi.setSystemTime(new Date(946702799999));
const Client = STSClient;

const mode = (process.env.SNAPSHOT_MODE as "write" | "compare") ?? "write";

describe("STSClient" + ` (${mode})`, () => {
  const runner = new SnapshotRunner({
    snapshotDirPath: join(__dirname, "snapshots"),
    Client,
    mode,
    testCase(caseName: string, run: () => Promise<void>) {
      it(caseName, run);
    },
    assertions(caseName: string, expected: string, actual: string): Promise<void> {
      expect(actual).toEqual(expected);
      return Promise.resolve();
    },
    schemas: new Map<any, any>([
      [AssumeRole$, AssumeRoleCommand],
      [AssumeRoleWithSAML$, AssumeRoleWithSAMLCommand],
      [AssumeRoleWithWebIdentity$, AssumeRoleWithWebIdentityCommand],
      [AssumeRoot$, AssumeRootCommand],
      [DecodeAuthorizationMessage$, DecodeAuthorizationMessageCommand],
      [GetAccessKeyInfo$, GetAccessKeyInfoCommand],
      [GetCallerIdentity$, GetCallerIdentityCommand],
      [GetCertificate$, GetCertificateCommand],
      [GetDelegatedAccessToken$, GetDelegatedAccessTokenCommand],
      [GetFederationToken$, GetFederationTokenCommand],
      [GetScopedCredentials$, GetScopedCredentialsCommand],
      [GetSessionToken$, GetSessionTokenCommand],
      [GetTrustBundles$, GetTrustBundlesCommand],
      [GetWebIdentityToken$, GetWebIdentityTokenCommand],
      [IssueWorkloadIdentityContext$, IssueWorkloadIdentityContextCommand],
    ]),
    errors: [
      ExpiredTokenException$,
      ExpiredTradeInTokenException$,
      IDPCommunicationErrorException$,
      IDPRejectedClaimException$,
      InsufficientSessionLifetimeException$,
      InvalidAttestationDocumentException$,
      InvalidAuthorizationMessageException$,
      InvalidContextAssertionException$,
      InvalidIdentityTokenException$,
      InvalidSubjectCredentialsException$,
      InvalidWorkloadIdentityConfigurationException$,
      JWTPayloadSizeExceededException$,
      MalformedCertificateSigningRequestException$,
      MalformedPolicyDocumentException$,
      OutboundWebIdentityFederationDisabledException$,
      PackedPolicyTooLargeException$,
      RegionalSignerUnavailableException$,
      RegionDisabledException$,
      ResourceNotFoundException$,
      SessionDurationEscalationException$,
      SignerNotConfiguredException$,
    ],
  });
  runner.run();
}, 30_000);
