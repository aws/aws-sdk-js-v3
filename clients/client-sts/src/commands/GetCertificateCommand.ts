// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetCertificateRequest, GetCertificateResponse } from "../models/models_0";
import { GetCertificate$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetCertificateCommand}.
 */
export interface GetCertificateCommandInput extends GetCertificateRequest {}
/**
 * @public
 *
 * The output of {@link GetCertificateCommand}.
 */
export interface GetCertificateCommandOutput extends GetCertificateResponse, __MetadataBearer {}

/**
 * <p>Returns an X.509 SPIFFE Verifiable Identity Document (X509-SVID) for the workload identity
 *          of the calling session. Your workload can use the certificate to prove its identity to peers,
 *          for example in mutual TLS (mTLS). The X.509 signer of the workload identity provider that issued
 *          the workload identity of the session signs the certificate in the Amazon Web Services Region that you send
 *          the request to.</p>
 *          <p>You can call <code>GetCertificate</code> only with temporary credentials for a role session
 *          that has a workload identity, and the workload identity provider must use the SPIFFE naming
 *          scheme. You can't call it with long-term IAM user credentials or with federated user
 *          credentials from <a>GetFederationToken</a>. Amazon Web Services STS denies the request if the
 *          calling session doesn't have a workload identity. Amazon Web Services STS also denies the request if the
 *          workload identity template or provider of the session no longer exists.</p>
 *          <p>Amazon Web Services STS takes the identity in the certificate from the calling session, not from the
 *          request. Amazon Web Services STS uses only the public key from the certificate signing request (CSR) that
 *          you provide. The certificate chain in the response can include the root certificate authority
 *          (CA) certificate, so don't use it as a source of trust anchors. To verify certificates that
 *          Amazon Web Services STS issues, get trust anchors only from <a>GetTrustBundles</a>.</p>
 *          <p>To call <code>GetCertificate</code>, you must have permission for the
 *             <code>sts:GetCertificate</code> action. Because Amazon Web Services STS issues the certificate on your behalf,
 *          you must also have permission for the <code>acm-pca:IssueCertificate</code> and
 *             <code>acm-pca:GetCertificate</code> actions on the certificate authority (CA) that the signer
 *          of the workload identity provider uses.</p>
 *          <p>Amazon Web Services STS returns some errors from Amazon Web Services Private CA to you. If Amazon Web Services Private CA denies the
 *          request, the request fails with an access denied error. Check your permissions on the CA. If
 *          the account that owns the CA has exceeded its Amazon Web Services Private CA quota for issuing certificates,
 *          the request fails with a throttling error. Check the quotas for Amazon Web Services Private CA in that
 *          account.</p>
 *          <note>
 *             <p>The <code>GetCertificate</code> API is not available on the STS global endpoint. Send
 *             requests to an STS endpoint in an Amazon Web Services Region.</p>
 *          </note>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { STSClient, GetCertificateCommand } from "@aws-sdk/client-sts"; // ES Modules import
 * // const { STSClient, GetCertificateCommand } = require("@aws-sdk/client-sts"); // CommonJS import
 * // import type { STSClientConfig } from "@aws-sdk/client-sts";
 * const config = {}; // type is STSClientConfig
 * const client = new STSClient(config);
 * const input = { // GetCertificateRequest
 *   CertificateSigningRequest: "STRING_VALUE", // required
 *   MaxDurationSeconds: Number("int"),
 * };
 * const command = new GetCertificateCommand(input);
 * const response = await client.send(command);
 * // { // GetCertificateResponse
 * //   Certificate: "STRING_VALUE",
 * //   CertificateChain: "STRING_VALUE",
 * //   NotBefore: new Date("TIMESTAMP"),
 * //   NotAfter: new Date("TIMESTAMP"),
 * //   Subject: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetCertificateCommandInput - {@link GetCertificateCommandInput}
 * @returns {@link GetCertificateCommandOutput}
 * @see {@link GetCertificateCommandInput} for command's `input` shape.
 * @see {@link GetCertificateCommandOutput} for command's `response` shape.
 * @see {@link STSClientResolvedConfig | config} for STSClient's `config` shape.
 *
 * @throws {@link MalformedCertificateSigningRequestException} (client fault)
 *  <p>The certificate signing request (CSR) isn't valid. The CSR is blank, isn't a valid
 *             PEM-encoded PKCS #10 request, has a signature that doesn't verify, or uses a key type or key
 *             size that the signer doesn't support. Correct the CSR and then retry the request.</p>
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
 * @example To get an X.509 certificate for the workload identity of the calling session
 * ```javascript
 * //
 * const input = {
 *   CertificateSigningRequest: "-----BEGIN CERTIFICATE REQUEST-----
 * MIIBETCBuAIBADAAMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEXAMPLE...
 * -----END CERTIFICATE REQUEST-----",
 *   MaxDurationSeconds: 3600
 * };
 * const command = new GetCertificateCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Certificate: "-----BEGIN CERTIFICATE-----
 * MIICxzCCAk2gAwIBAgIQEXAMPLE...
 * -----END CERTIFICATE-----",
 *   CertificateChain: "-----BEGIN CERTIFICATE-----
 * MIICIjCCAaigAwIBAgIQEXAMPLE...
 * -----END CERTIFICATE-----",
 *   NotAfter: "2026-11-12T18:00:00Z",
 *   NotBefore: "2026-11-12T16:55:00Z",
 *   Subject: "spiffe://example.org/payments/checkout"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetCertificateCommand extends command<GetCertificateCommandInput, GetCertificateCommandOutput>(
  _ep0,
  _mw0,
  "GetCertificate",
  GetCertificate$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetCertificateRequest;
      output: GetCertificateResponse;
    };
    sdk: {
      input: GetCertificateCommandInput;
      output: GetCertificateCommandOutput;
    };
  };
}
