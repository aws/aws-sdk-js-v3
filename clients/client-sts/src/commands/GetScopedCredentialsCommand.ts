// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetScopedCredentialsRequest, GetScopedCredentialsResponse } from "../models/models_0";
import { GetScopedCredentials$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetScopedCredentialsCommand}.
 */
export interface GetScopedCredentialsCommandInput extends GetScopedCredentialsRequest {}
/**
 * @public
 *
 * The output of {@link GetScopedCredentialsCommand}.
 */
export interface GetScopedCredentialsCommandOutput extends GetScopedCredentialsResponse, __MetadataBearer {}

/**
 * Returns a set of temporary security credentials that are scoped down from the caller's existing temporary security credentials.
 * `GetScopedCredentials` preserves the caller's identity while narrowing the permissions and optionally shortening the session lifetime.
 *
 * For a comparison of `GetScopedCredentials` with the other API operations that produce temporary security credentials, see [Requesting
 * Temporary Security Credentials](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_request.html) and [Compare STS
 * credentials](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_sts-comparison.html) in the IAM User Guide.
 *
 * **Credential requirements**
 *
 * You can only call `GetScopedCredentials` with temporary security credentials, for example, credentials from an assumed role or a
 * federated session. You cannot call it with IAM user credentials or root credentials. If you want to scope down IAM user credentials,
 * first call `GetSessionToken` to get temporary security credentials, and then call `GetScopedCredentials` with those credentials.
 *
 * > **Note:** The `GetScopedCredentials` API is not available on the STS Global endpoint.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { STSClient, GetScopedCredentialsCommand } from "@aws-sdk/client-sts"; // ES Modules import
 * // const { STSClient, GetScopedCredentialsCommand } = require("@aws-sdk/client-sts"); // CommonJS import
 * // import type { STSClientConfig } from "@aws-sdk/client-sts";
 * const config = {}; // type is STSClientConfig
 * const client = new STSClient(config);
 * const input = { // GetScopedCredentialsRequest
 *   Policy: "STRING_VALUE",
 *   DurationSeconds: Number("int"),
 *   MinimumSessionTokenSize: Number("int"),
 *   ScopedSessionDescription: "STRING_VALUE",
 * };
 * const command = new GetScopedCredentialsCommand(input);
 * const response = await client.send(command);
 * // { // GetScopedCredentialsResponse
 * //   Credentials: { // Credentials
 * //     AccessKeyId: "STRING_VALUE", // required
 * //     SecretAccessKey: "STRING_VALUE", // required
 * //     SessionToken: "STRING_VALUE", // required
 * //     Expiration: new Date("TIMESTAMP"), // required
 * //   },
 * //   SessionInfo: { // ScopedSession
 * //     ScopedSessionId: "STRING_VALUE", // required
 * //     Arn: "STRING_VALUE", // required
 * //   },
 * //   SessionTokenUtilization: Number("int"),
 * //   SessionTokenSize: Number("int"),
 * //   ScopedPoliciesCount: Number("int"),
 * //   SourceIdentity: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetScopedCredentialsCommandInput - {@link GetScopedCredentialsCommandInput}
 * @returns {@link GetScopedCredentialsCommandOutput}
 * @see {@link GetScopedCredentialsCommandInput} for command's `input` shape.
 * @see {@link GetScopedCredentialsCommandOutput} for command's `response` shape.
 * @see {@link STSClientResolvedConfig | config} for STSClient's `config` shape.
 *
 * @throws {@link InsufficientSessionLifetimeException} (client fault)
 *
 * The request was rejected because the requested `DurationSeconds` is greater than the remaining lifetime of the calling session.
 * `GetScopedCredentials` cannot extend a session beyond its original expiration. Request a duration that is less than or equal to the
 * calling session's remaining lifetime, or omit `DurationSeconds` to inherit it.
 *
 * @throws {@link InvalidSubjectCredentialsException} (client fault)
 *
 * The request was rejected because the session used to call `GetScopedCredentials` is not a valid session. The calling session's
 * credentials could not be validated or resolved.
 *
 * @throws {@link MalformedPolicyDocumentException} (client fault)
 *
 * The request was rejected because the policy document was malformed. The error message describes the specific error.
 *
 * @throws {@link PackedPolicyTooLargeException} (client fault)
 *
 * The request was rejected because the session token exceeded the maximum allowed size. The error message reports the session token size
 * and the maximum allowed size, both in bytes. Session policies and session tags add to the session token size. For more information, see
 * [Passing Session Tags in STS](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html) in the *IAM User Guide*.
 *
 * You might receive this error even though you meet the individual session policy and session tag limits. Monitor
 * `SessionTokenUtilization` to track how close the session token is to the maximum allowed size. For more information, see [IAM and STS
 * Entity Character Limits](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-limits-entity-length)
 * in the *IAM User Guide*.
 *
 * @throws {@link STSServiceException}
 *
 * Base exception class for all service exceptions from STS service.
 *
 * @example To scope down existing temporary credentials
 * ```javascript
 * //
 * const input = {
 *   DurationSeconds: 3600,
 *   Policy: `{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":"s3:GetObject","Resource":"arn:aws:s3:::example-bucket/*"}]}`
 * };
 * const command = new GetScopedCredentialsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Credentials: {
 *     AccessKeyId: "AKIAIOSFODNN7EXAMPLE",
 *     Expiration: "2011-07-15T23:28:33.359Z",
 *     SecretAccessKey: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYzEXAMPLEKEY",
 *     SessionToken: "AQoEXAMPLEH4aoAH0gNCAPyJxz4BlCFFxWNE1OPTgk5TthT+FvwqnKwRcOIfrRh3c/LTo6UDdyJwOOvEVPvLXCrrrUtdnniCEXAMPLE/IvU1dYUg2RVAJBanLiHb4IgRmpRV3zrkuWJOgQs8IZZaIv2BXIa2R4OlgkBN9bkUDNCJiBeb/AXlzBBko7b15fjrBs2+cTQtpZ3CYWFXG8C5zqx37wnOE49mRl/+OtkIKGO7fAE"
 *   },
 *   ScopedPoliciesCount: 1,
 *   SessionInfo: {
 *     Arn: "arn:aws:sts::123456789012:assumed-role/example-role/example-session",
 *     ScopedSessionId: "AROAEXAMPLEID:example-session"
 *   },
 *   SourceIdentity: "example-source-identity"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetScopedCredentialsCommand extends command<GetScopedCredentialsCommandInput, GetScopedCredentialsCommandOutput>(
  _ep0,
  _mw0,
  "GetScopedCredentials",
  GetScopedCredentials$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetScopedCredentialsRequest;
      output: GetScopedCredentialsResponse;
    };
    sdk: {
      input: GetScopedCredentialsCommandInput;
      output: GetScopedCredentialsCommandOutput;
    };
  };
}
