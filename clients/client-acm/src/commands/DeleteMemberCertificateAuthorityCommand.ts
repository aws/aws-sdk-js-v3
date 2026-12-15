// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep2, _mw0, command } from "../commandBuilder";
import type { DeleteMemberCertificateAuthorityInput, DeleteMemberCertificateAuthorityOutput } from "../models/models_0";
import { DeleteMemberCertificateAuthority$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteMemberCertificateAuthorityCommand}.
 */
export interface DeleteMemberCertificateAuthorityCommandInput extends DeleteMemberCertificateAuthorityInput {}
/**
 * @public
 *
 * The output of {@link DeleteMemberCertificateAuthorityCommand}.
 */
export interface DeleteMemberCertificateAuthorityCommandOutput extends DeleteMemberCertificateAuthorityOutput, __MetadataBearer {}

/**
 * Deletes a private certificate authority (CA) in a member account of the caller's organization. AWS Private
 * Certificate Authority (AWS Private CA) applies the rules of its DeleteCertificateAuthority operation, including
 * which CA states can be deleted and how long a deleted CA can be restored. For details, see
 * DeleteCertificateAuthority in the AWS Private CA API Reference.
 *
 * The caller must be the organization's management account or its delegated administrator, Certificate actions for
 * organizations must be on, and the call must be made in the organization's home Region. For every check and error,
 * see UpdateMemberCertificateAuthority.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMClient, DeleteMemberCertificateAuthorityCommand } from "@aws-sdk/client-acm"; // ES Modules import
 * // const { ACMClient, DeleteMemberCertificateAuthorityCommand } = require("@aws-sdk/client-acm"); // CommonJS import
 * // import type { ACMClientConfig } from "@aws-sdk/client-acm";
 * const config = {}; // type is ACMClientConfig
 * const client = new ACMClient(config);
 * const input = { // DeleteMemberCertificateAuthorityInput
 *   CertificateAuthorityArn: "STRING_VALUE", // required
 *   PermanentDeletionTimeInDays: Number("int"),
 * };
 * const command = new DeleteMemberCertificateAuthorityCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteMemberCertificateAuthorityCommandInput - {@link DeleteMemberCertificateAuthorityCommandInput}
 * @returns {@link DeleteMemberCertificateAuthorityCommandOutput}
 * @see {@link DeleteMemberCertificateAuthorityCommandInput} for command's `input` shape.
 * @see {@link DeleteMemberCertificateAuthorityCommandOutput} for command's `response` shape.
 * @see {@link ACMClientResolvedConfig | config} for ACMClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have access required to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * You are trying to update a resource or configuration that is already being created or updated. Wait for the previous operation to
 * finish and try again.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request processing has failed because of an unknown error, exception, or failure.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified certificate cannot be found in the caller's account or the caller's account cannot be found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because it exceeded a quota.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The supplied input failed to satisfy constraints of an Amazon Web Services service.
 *
 * @throws {@link ACMServiceException}
 *
 * Base exception class for all service exceptions from ACM service.
 *
 * @example Delete a certificate authority in a member account
 * ```javascript
 * // The certificate authority is DISABLED and can be restored for 7 days.
 * const input = {
 *   CertificateAuthorityArn: "arn:aws:acm-pca:us-west-2:444455556666:certificate-authority/12345678-1234-1234-1234-123456789012",
 *   PermanentDeletionTimeInDays: 7
 * };
 * const command = new DeleteMemberCertificateAuthorityCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @example Delete a certificate authority that is still active
 * ```javascript
 * // AWS Private CA rejects the request because the certificate authority is ACTIVE.
 * const input = {
 *   CertificateAuthorityArn: "arn:aws:acm-pca:us-west-2:444455556666:certificate-authority/12345678-1234-1234-1234-123456789012"
 * };
 * const command = new DeleteMemberCertificateAuthorityCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteMemberCertificateAuthorityCommand extends command<DeleteMemberCertificateAuthorityCommandInput, DeleteMemberCertificateAuthorityCommandOutput>(
  _ep2,
  _mw0,
  "DeleteMemberCertificateAuthority",
  DeleteMemberCertificateAuthority$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteMemberCertificateAuthorityInput;
      output: {};
    };
    sdk: {
      input: DeleteMemberCertificateAuthorityCommandInput;
      output: DeleteMemberCertificateAuthorityCommandOutput;
    };
  };
}
