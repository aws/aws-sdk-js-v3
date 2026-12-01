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
 * <p>Returns a signed JSON Web Token (JWT) that represents the calling Amazon Web Services identity or, if you set
 *             <code>SubjectMode</code> to <code>OriginIdentity</code>, the human user or workload on whose behalf the
 *          calling session acts. The returned JWT can be used to authenticate with external services that support OIDC discovery.
 *          The token is signed by Amazon Web Services STS and can be publicly verified using the verification keys published at the issuer's JWKS endpoint.</p>
 *          <p>For a token of type <code>AWSIdentity</code> (the default), the <code>sub</code> (subject) claim contains the
 *          identity that <code>SubjectMode</code> selects. Whichever
 *          subject mode you use, the <code>principal_id</code> claim under the <code>https://sts.amazonaws.com/</code>
 *          namespace contains the ARN of the principal that requested the token, when that principal has an ARN. For a
 *          role session, this is the ARN of the role.</p>
 *          <p>If you set <code>TokenType</code> to <code>JWT_SVID</code>, Amazon Web Services STS instead returns a JWT SPIFFE Verifiable Identity Document (JWT-SVID) for the workload identity of the calling session. You can request a
 *          JWT-SVID only with temporary credentials for a role session that has a workload identity, and the workload
 *          identity provider must use the SPIFFE naming scheme. Amazon Web Services STS sets the
 *             <code>sub</code> claim to the SPIFFE ID of the workload and the <code>iss</code> claim from the workload
 *          identity provider, and signs the token with the JWT signer of the provider.</p>
 *          <p>A JWT-SVID contains only the
 *             <code>sub</code>, <code>aud</code>, <code>iss</code>, <code>iat</code>, <code>exp</code>, and
 *             <code>jti</code> claims. You must specify exactly one audience for a JWT-SVID, and you can't specify
 *             <code>Tags</code>.</p>
 *          <p>The <code>iss</code> claim of a JWT-SVID identifies a public issuer endpoint that publishes OpenID
 *          Connect (OIDC) discovery metadata and a JSON Web Key Set (JWKS) for the provider. Services that verify
 *          the token (relying parties) can verify a JWT-SVID through standard OIDC discovery from the <code>iss</code> value, in the same way as a
 *          token of type <code>AWSIdentity</code>. They can also verify it with the trust bundle that
 *          <a>GetTrustBundles</a> returns.</p>
 *          <p>
 *             <code>TokenType</code> is mutually exclusive with <code>SubjectMode</code> and <code>Scope</code>. If you
 *          specify <code>TokenType</code>, with either value, you can't also specify <code>SubjectMode</code> or
 *             <code>Scope</code>.</p>
 *          <note>
 *             <p>The <code>GetWebIdentityToken</code> API is not available on the STS Global endpoint.</p>
 *          </note>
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
 *  <p>The requested token payload size exceeds the maximum allowed size. Reduce the number of request tags included in the <code>GetWebIdentityToken</code> API call to reduce the token payload size.</p>
 *
 * @throws {@link OutboundWebIdentityFederationDisabledException} (client fault)
 *  <p>The outbound web identity federation feature is not enabled for this account. To use
 *             this feature, you must first enable it through the Amazon Web Services Management Console or API.</p>
 *
 * @throws {@link RegionalSignerUnavailableException} (client fault)
 *  <p>The workload identity provider has a signer of the requested type, but no signer in the
 *             Amazon Web Services Region that you sent the request to can sign it right now. This can happen for the
 *             following reasons:</p>
 *          <ul>
 *             <li>
 *                <p>The signer isn't active yet. A newly added signer doesn't start signing until its
 *                     scheduled start time. Retry the request after that time.</p>
 *             </li>
 *             <li>
 *                <p>The certificate authority (CA) that the signer uses for <code>GetCertificate</code>
 *                     can't issue certificates in this Region, for example because you disabled the CA, it
 *                     expired, or it doesn't exist in this Region. Make sure that the signing CA is active and properly configured, or ask your
 *                     administrator to check its status.</p>
 *             </li>
 *             <li>
 *                <p>The account that owns the workload identity provider for <code>GetCertificate</code>
 *                     isn't active. For example, the account is suspended or closed.</p>
 *             </li>
 *          </ul>
 *
 * @throws {@link SessionDurationEscalationException} (client fault)
 *  <p>The requested token duration would extend the session beyond its original expiration time.
 *             You cannot use this operation to extend the lifetime of a session beyond what was granted when the session was originally created.</p>
 *
 * @throws {@link SignerNotConfiguredException} (client fault)
 *  <p>The workload identity provider for the calling session doesn't have a signer for the type
 *             of credential that you requested. To call <code>GetCertificate</code>, the provider must have
 *             an X.509 signer. To call <code>GetWebIdentityToken</code> with a <code>TokenType</code> of
 *             <code>JWT_SVID</code>, the provider must have a JWT signer. Add a signer of that type to the
 *             provider, or ask your administrator to add one, and then retry the request.</p>
 *
 * @throws {@link STSServiceException}
 * <p>Base exception class for all service exceptions from STS service.</p>
 *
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
