// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep2, _mw0, command } from "../commandBuilder";
import type { RevokeMemberIssuedCertificateInput, RevokeMemberIssuedCertificateOutput } from "../models/models_0";
import { RevokeMemberIssuedCertificate$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RevokeMemberIssuedCertificateCommand}.
 */
export interface RevokeMemberIssuedCertificateCommandInput extends RevokeMemberIssuedCertificateInput {}
/**
 * @public
 *
 * The output of {@link RevokeMemberIssuedCertificateCommand}.
 */
export interface RevokeMemberIssuedCertificateCommandOutput extends RevokeMemberIssuedCertificateOutput, __MetadataBearer {}

/**
 * Revokes a certificate that a private certificate authority (CA) in a member account of the caller's organization
 * issued. AWS Private Certificate Authority (AWS Private CA) applies the rules of its RevokeCertificate operation,
 * including which certificates it can revoke. For details, see RevokeCertificate in the AWS Private CA API Reference.
 *
 * The caller must be the organization's management account or its delegated administrator, Certificate actions for
 * organizations must be on, and the call must be made in the organization's home Region. For every check and error,
 * see UpdateMemberCertificateAuthority.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMClient, RevokeMemberIssuedCertificateCommand } from "@aws-sdk/client-acm"; // ES Modules import
 * // const { ACMClient, RevokeMemberIssuedCertificateCommand } = require("@aws-sdk/client-acm"); // CommonJS import
 * // import type { ACMClientConfig } from "@aws-sdk/client-acm";
 * const config = {}; // type is ACMClientConfig
 * const client = new ACMClient(config);
 * const input = { // RevokeMemberIssuedCertificateInput
 *   CertificateAuthorityArn: "STRING_VALUE", // required
 *   CertificateSerial: "STRING_VALUE", // required
 *   RevocationReason: "UNSPECIFIED" || "KEY_COMPROMISE" || "CERTIFICATE_AUTHORITY_COMPROMISE" || "AFFILIATION_CHANGED" || "SUPERSEDED" || "CESSATION_OF_OPERATION" || "PRIVILEGE_WITHDRAWN" || "A_A_COMPROMISE", // required
 * };
 * const command = new RevokeMemberIssuedCertificateCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param RevokeMemberIssuedCertificateCommandInput - {@link RevokeMemberIssuedCertificateCommandInput}
 * @returns {@link RevokeMemberIssuedCertificateCommandOutput}
 * @see {@link RevokeMemberIssuedCertificateCommandInput} for command's `input` shape.
 * @see {@link RevokeMemberIssuedCertificateCommandOutput} for command's `response` shape.
 * @see {@link ACMClientResolvedConfig | config} for ACMClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have access required to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>You are trying to update a resource or configuration that is already being created or updated. Wait for the previous operation to finish and try again.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception, or failure.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified certificate cannot be found in the caller's account or the caller's account cannot be found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because it exceeded a quota.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The supplied input failed to satisfy constraints of an Amazon Web Services service.</p>
 *
 * @throws {@link ACMServiceException}
 * <p>Base exception class for all service exceptions from ACM service.</p>
 *
 *
 * @example Revoke a certificate a member account's certificate authority issued
 * ```javascript
 * // The certificate authority in account 444455556666 issued a certificate whose private key was exposed.
 * const input = {
 *   CertificateAuthorityArn: "arn:aws:acm-pca:us-west-2:444455556666:certificate-authority/12345678-1234-1234-1234-123456789012",
 *   CertificateSerial: "79:3f:0d:5b:6a:04:12:5e:2c:9c:fb:52:37:35:98:fe",
 *   RevocationReason: "KEY_COMPROMISE"
 * };
 * const command = new RevokeMemberIssuedCertificateCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @example Revoke a certificate that is already revoked
 * ```javascript
 * // AWS Private CA in the member account has already revoked the certificate.
 * const input = {
 *   CertificateAuthorityArn: "arn:aws:acm-pca:us-west-2:444455556666:certificate-authority/12345678-1234-1234-1234-123456789012",
 *   CertificateSerial: "79:3f:0d:5b:6a:04:12:5e:2c:9c:fb:52:37:35:98:fe",
 *   RevocationReason: "SUPERSEDED"
 * };
 * const command = new RevokeMemberIssuedCertificateCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class RevokeMemberIssuedCertificateCommand extends command<RevokeMemberIssuedCertificateCommandInput, RevokeMemberIssuedCertificateCommandOutput>(
  _ep2,
  _mw0,
  "RevokeMemberIssuedCertificate",
  RevokeMemberIssuedCertificate$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RevokeMemberIssuedCertificateInput;
      output: {};
    };
    sdk: {
      input: RevokeMemberIssuedCertificateCommandInput;
      output: RevokeMemberIssuedCertificateCommandOutput;
    };
  };
}
