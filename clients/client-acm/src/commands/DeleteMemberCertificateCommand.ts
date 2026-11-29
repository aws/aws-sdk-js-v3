// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep2, _mw0, command } from "../commandBuilder";
import type { DeleteMemberCertificateInput, DeleteMemberCertificateOutput } from "../models/models_0";
import { DeleteMemberCertificate$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteMemberCertificateCommand}.
 */
export interface DeleteMemberCertificateCommandInput extends DeleteMemberCertificateInput {}
/**
 * @public
 *
 * The output of {@link DeleteMemberCertificateCommand}.
 */
export interface DeleteMemberCertificateCommandOutput extends DeleteMemberCertificateOutput, __MetadataBearer {}

/**
 * Deletes an AWS Certificate Manager (ACM) certificate in a member account of the caller's organization. ACM applies
 * the rules of its DeleteCertificate operation, including when it cannot delete a certificate. For details, see
 * DeleteCertificate in the AWS Certificate Manager API Reference.
 *
 * The caller must be the organization's management account or its delegated administrator, Certificate actions for
 * organizations must be on, and the call must be made in the organization's home Region. For every check and error,
 * see RenewMemberCertificate.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMClient, DeleteMemberCertificateCommand } from "@aws-sdk/client-acm"; // ES Modules import
 * // const { ACMClient, DeleteMemberCertificateCommand } = require("@aws-sdk/client-acm"); // CommonJS import
 * // import type { ACMClientConfig } from "@aws-sdk/client-acm";
 * const config = {}; // type is ACMClientConfig
 * const client = new ACMClient(config);
 * const input = { // DeleteMemberCertificateInput
 *   CertificateArn: "STRING_VALUE", // required
 * };
 * const command = new DeleteMemberCertificateCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteMemberCertificateCommandInput - {@link DeleteMemberCertificateCommandInput}
 * @returns {@link DeleteMemberCertificateCommandOutput}
 * @see {@link DeleteMemberCertificateCommandInput} for command's `input` shape.
 * @see {@link DeleteMemberCertificateCommandOutput} for command's `response` shape.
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
 * @example Delete a certificate in a member account
 * ```javascript
 * // No AWS resource in account 444455556666 uses the certificate any longer.
 * const input = {
 *   CertificateArn: "arn:aws:acm:us-west-2:444455556666:certificate/1a2b3c4d-5678-90ab-cdef-EXAMPLE22222"
 * };
 * const command = new DeleteMemberCertificateCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @example Delete a certificate that is still in use
 * ```javascript
 * // A load balancer in the member account still uses the certificate.
 * const input = {
 *   CertificateArn: "arn:aws:acm:us-west-2:444455556666:certificate/1a2b3c4d-5678-90ab-cdef-EXAMPLE22222"
 * };
 * const command = new DeleteMemberCertificateCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteMemberCertificateCommand extends command<DeleteMemberCertificateCommandInput, DeleteMemberCertificateCommandOutput>(
  _ep2,
  _mw0,
  "DeleteMemberCertificate",
  DeleteMemberCertificate$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteMemberCertificateInput;
      output: {};
    };
    sdk: {
      input: DeleteMemberCertificateCommandInput;
      output: DeleteMemberCertificateCommandOutput;
    };
  };
}
