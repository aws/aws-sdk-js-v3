// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep2, _mw0, command } from "../commandBuilder";
import type { RevokeMemberCertificateInput, RevokeMemberCertificateOutput } from "../models/models_0";
import { RevokeMemberCertificate$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RevokeMemberCertificateCommand}.
 */
export interface RevokeMemberCertificateCommandInput extends RevokeMemberCertificateInput {}
/**
 * @public
 *
 * The output of {@link RevokeMemberCertificateCommand}.
 */
export interface RevokeMemberCertificateCommandOutput extends RevokeMemberCertificateOutput, __MetadataBearer {}

/**
 * Revokes an AWS Certificate Manager (ACM) certificate in a member account of the caller's organization, and returns
 * the ARN of the revoked certificate. ACM applies the rules of its RevokeCertificate operation, including which
 * certificates it can revoke. For details, see RevokeCertificate in the AWS Certificate Manager API Reference.
 *
 * The caller must be the organization's management account or its delegated administrator, Certificate actions for
 * organizations must be on, and the call must be made in the organization's home Region. For every check and error,
 * see RenewMemberCertificate.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMClient, RevokeMemberCertificateCommand } from "@aws-sdk/client-acm"; // ES Modules import
 * // const { ACMClient, RevokeMemberCertificateCommand } = require("@aws-sdk/client-acm"); // CommonJS import
 * // import type { ACMClientConfig } from "@aws-sdk/client-acm";
 * const config = {}; // type is ACMClientConfig
 * const client = new ACMClient(config);
 * const input = { // RevokeMemberCertificateInput
 *   CertificateArn: "STRING_VALUE", // required
 *   RevocationReason: "UNSPECIFIED" || "KEY_COMPROMISE" || "CA_COMPROMISE" || "AFFILIATION_CHANGED" || "SUPERCEDED" || "SUPERSEDED" || "CESSATION_OF_OPERATION" || "CERTIFICATE_HOLD" || "REMOVE_FROM_CRL" || "PRIVILEGE_WITHDRAWN" || "A_A_COMPROMISE", // required
 * };
 * const command = new RevokeMemberCertificateCommand(input);
 * const response = await client.send(command);
 * // { // RevokeMemberCertificateOutput
 * //   CertificateArn: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param RevokeMemberCertificateCommandInput - {@link RevokeMemberCertificateCommandInput}
 * @returns {@link RevokeMemberCertificateCommandOutput}
 * @see {@link RevokeMemberCertificateCommandInput} for command's `input` shape.
 * @see {@link RevokeMemberCertificateCommandOutput} for command's `response` shape.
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
 * @example Revoke a certificate in a member account
 * ```javascript
 * // The certificate's private key was exposed.
 * const input = {
 *   CertificateArn: "arn:aws:acm:us-west-2:444455556666:certificate/1a2b3c4d-5678-90ab-cdef-EXAMPLE22222",
 *   RevocationReason: "KEY_COMPROMISE"
 * };
 * const command = new RevokeMemberCertificateCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   CertificateArn: "arn:aws:acm:us-west-2:444455556666:certificate/1a2b3c4d-5678-90ab-cdef-EXAMPLE22222"
 * }
 * *\/
 * ```
 *
 * @example Revoke a certificate that is already revoked
 * ```javascript
 * // ACM in the member account has already revoked the certificate.
 * const input = {
 *   CertificateArn: "arn:aws:acm:us-west-2:444455556666:certificate/1a2b3c4d-5678-90ab-cdef-EXAMPLE22222",
 *   RevocationReason: "SUPERSEDED"
 * };
 * const command = new RevokeMemberCertificateCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class RevokeMemberCertificateCommand extends command<RevokeMemberCertificateCommandInput, RevokeMemberCertificateCommandOutput>(
  _ep2,
  _mw0,
  "RevokeMemberCertificate",
  RevokeMemberCertificate$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RevokeMemberCertificateInput;
      output: RevokeMemberCertificateOutput;
    };
    sdk: {
      input: RevokeMemberCertificateCommandInput;
      output: RevokeMemberCertificateCommandOutput;
    };
  };
}
