// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetWebIdentityTokenRequest, GetWebIdentityTokenResponse } from "../models/models_0";
import { GetWebIdentityToken$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetWebIdentityTokenCommand}.
 */
export interface GetWebIdentityTokenCommandInput extends GetWebIdentityTokenRequest {}
/**
 * @public
 *
 * The output of {@link GetWebIdentityTokenCommand}.
 */
export interface GetWebIdentityTokenCommandOutput extends GetWebIdentityTokenResponse, __MetadataBearer {}

/**
 * Returns a signed JSON Web Token (JWT) that represents the calling Amazon Web Services identity or, if you set `SubjectMode` to
 * `OriginIdentity`, the human user or workload on whose behalf the calling session acts. The returned JWT can be used to authenticate
 * with external services that support OIDC discovery. The token is signed by Amazon Web Services STS and can be publicly verified using
 * the verification keys published at the issuer's JWKS endpoint.
 *
 * For a token of type `AWSIdentity` (the default), the `sub` (subject) claim contains the identity that `SubjectMode` selects. Whichever
 * subject mode you use, the `principal_id` claim under the `https://sts.amazonaws.com/` namespace contains the ARN of the principal that
 * requested the token, when that principal has an ARN. For a role session, this is the ARN of the role.
 *
 * If you set `TokenType` to `JWT_SVID`, Amazon Web Services STS instead returns a JWT SPIFFE Verifiable Identity Document (JWT-SVID) for
 * the workload identity of the calling session. You can request a JWT-SVID only with temporary credentials for a role session that has a
 * workload identity, and the workload identity provider must use the SPIFFE naming scheme. Amazon Web Services STS sets the `sub` claim
 * to the SPIFFE ID of the workload and the `iss` claim from the workload identity provider, and signs the token with the JWT signer of
 * the provider.
 *
 * A JWT-SVID contains only the `sub`, `aud`, `iss`, `iat`, `exp`, and `jti` claims. You must specify exactly one audience for a JWT-SVID,
 * and you can't specify `Tags`.
 *
 * The `iss` claim of a JWT-SVID identifies a public issuer endpoint that publishes OpenID Connect (OIDC) discovery metadata and a JSON
 * Web Key Set (JWKS) for the provider. Services that verify the token (relying parties) can verify a JWT-SVID through standard OIDC
 * discovery from the `iss` value, in the same way as a token of type `AWSIdentity`. They can also verify it with the trust bundle that
 * GetTrustBundles returns.
 *
 * `TokenType` is mutually exclusive with `SubjectMode` and `Scope`. If you specify `TokenType`, with either value, you can't also specify
 * `SubjectMode` or `Scope`.
 *
 * > **Note:** The `GetWebIdentityToken` API is not available on the STS Global endpoint.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { STSClient, GetWebIdentityTokenCommand } from "@aws-sdk/client-sts"; // ES Modules import
 * // const { STSClient, GetWebIdentityTokenCommand } = require("@aws-sdk/client-sts"); // CommonJS import
 * // import type { STSClientConfig } from "@aws-sdk/client-sts";
 * const config = {}; // type is STSClientConfig
 * const client = new STSClient(config);
 * const input = { // GetWebIdentityTokenRequest
 *   Audience: [ // webIdentityTokenAudienceListType // required
 *     "STRING_VALUE",
 *   ],
 *   DurationSeconds: Number("int"),
 *   SigningAlgorithm: "STRING_VALUE", // required
 *   Scope: "STRING_VALUE",
 *   SubjectMode: "AWSIdentity" || "OriginIdentity",
 *   Tags: [ // tagListType
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 *   TokenType: "AWSIdentity" || "JWT_SVID",
 * };
 * const command = new GetWebIdentityTokenCommand(input);
 * const response = await client.send(command);
 * // { // GetWebIdentityTokenResponse
 * //   WebIdentityToken: "STRING_VALUE",
 * //   Expiration: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetWebIdentityTokenCommandInput - {@link GetWebIdentityTokenCommandInput}
 * @returns {@link GetWebIdentityTokenCommandOutput}
 * @see {@link GetWebIdentityTokenCommandInput} for command's `input` shape.
 * @see {@link GetWebIdentityTokenCommandOutput} for command's `response` shape.
 * @see {@link STSClientResolvedConfig | config} for STSClient's `config` shape.
 *
 * @throws {@link JWTPayloadSizeExceededException} (client fault)
 *
 * The requested token payload size exceeds the maximum allowed size. Reduce the number of request tags included in the
 * `GetWebIdentityToken` API call to reduce the token payload size.
 *
 * @throws {@link OutboundWebIdentityFederationDisabledException} (client fault)
 *
 * The outbound web identity federation feature is not enabled for this account. To use this feature, you must first enable it through the
 * Amazon Web Services Management Console or API.
 *
 * @throws {@link RegionalSignerUnavailableException} (client fault)
 *
 * The workload identity provider has a signer of the requested type, but no signer in the Amazon Web Services Region that you sent the
 * request to can sign it right now. This can happen for the following reasons:
 *
 * - The signer isn't active yet. A newly added signer doesn't start signing until its scheduled start time. Retry the request after that
 *   time.
 * - The certificate authority (CA) that the signer uses for `GetCertificate` can't issue certificates in this Region, for example because
 *   you disabled the CA, it expired, or it doesn't exist in this Region. Make sure that the signing CA is active and properly configured,
 *   or ask your administrator to check its status.
 * - The account that owns the workload identity provider for `GetCertificate` isn't active. For example, the account is suspended or
 *   closed.
 *
 * @throws {@link SessionDurationEscalationException} (client fault)
 *
 * The requested token duration would extend the session beyond its original expiration time. You cannot use this operation to extend the
 * lifetime of a session beyond what was granted when the session was originally created.
 *
 * @throws {@link SignerNotConfiguredException} (client fault)
 *
 * The workload identity provider for the calling session doesn't have a signer for the type of credential that you requested. To call
 * `GetCertificate`, the provider must have an X.509 signer. To call `GetWebIdentityToken` with a `TokenType` of `JWT_SVID`, the provider
 * must have a JWT signer. Add a signer of that type to the provider, or ask your administrator to add one, and then retry the request.
 *
 * @throws {@link STSServiceException}
 *
 * Base exception class for all service exceptions from STS service.
 *
 * @public
 */
export class GetWebIdentityTokenCommand extends command<GetWebIdentityTokenCommandInput, GetWebIdentityTokenCommandOutput>(
  _ep0,
  _mw0,
  "GetWebIdentityToken",
  GetWebIdentityToken$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetWebIdentityTokenRequest;
      output: GetWebIdentityTokenResponse;
    };
    sdk: {
      input: GetWebIdentityTokenCommandInput;
      output: GetWebIdentityTokenCommandOutput;
    };
  };
}
