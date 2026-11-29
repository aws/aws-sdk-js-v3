// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep2, _mw0, command } from "../commandBuilder";
import type {
  RestoreMemberCertificateAuthorityInput,
  RestoreMemberCertificateAuthorityOutput,
} from "../models/models_0";
import { RestoreMemberCertificateAuthority$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RestoreMemberCertificateAuthorityCommand}.
 */
export interface RestoreMemberCertificateAuthorityCommandInput extends RestoreMemberCertificateAuthorityInput {}
/**
 * @public
 *
 * The output of {@link RestoreMemberCertificateAuthorityCommand}.
 */
export interface RestoreMemberCertificateAuthorityCommandOutput extends RestoreMemberCertificateAuthorityOutput, __MetadataBearer {}

/**
 * Restores a deleted private certificate authority (CA) in a member account of the caller's organization. AWS Private
 * Certificate Authority (AWS Private CA) applies the rules of its RestoreCertificateAuthority operation, including
 * which CAs can be restored and until when. For details, see RestoreCertificateAuthority in the AWS Private CA API
 * Reference.
 *
 * The caller must be the organization's management account or its delegated administrator, Certificate actions for
 * organizations must be on, and the call must be made in the organization's home Region. For every check and error,
 * see UpdateMemberCertificateAuthority.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMClient, RestoreMemberCertificateAuthorityCommand } from "@aws-sdk/client-acm"; // ES Modules import
 * // const { ACMClient, RestoreMemberCertificateAuthorityCommand } = require("@aws-sdk/client-acm"); // CommonJS import
 * // import type { ACMClientConfig } from "@aws-sdk/client-acm";
 * const config = {}; // type is ACMClientConfig
 * const client = new ACMClient(config);
 * const input = { // RestoreMemberCertificateAuthorityInput
 *   CertificateAuthorityArn: "STRING_VALUE", // required
 * };
 * const command = new RestoreMemberCertificateAuthorityCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param RestoreMemberCertificateAuthorityCommandInput - {@link RestoreMemberCertificateAuthorityCommandInput}
 * @returns {@link RestoreMemberCertificateAuthorityCommandOutput}
 * @see {@link RestoreMemberCertificateAuthorityCommandInput} for command's `input` shape.
 * @see {@link RestoreMemberCertificateAuthorityCommandOutput} for command's `response` shape.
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
 * @example Restore a deleted certificate authority in a member account
 * ```javascript
 * // The certificate authority in account 444455556666 was deleted and is still in its permanent deletion period.
 * const input = {
 *   CertificateAuthorityArn: "arn:aws:acm-pca:us-west-2:444455556666:certificate-authority/12345678-1234-1234-1234-123456789012"
 * };
 * const command = new RestoreMemberCertificateAuthorityCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @example Restore a certificate authority that is not deleted
 * ```javascript
 * // AWS Private CA rejects the request because the certificate authority is not deleted.
 * const input = {
 *   CertificateAuthorityArn: "arn:aws:acm-pca:us-west-2:444455556666:certificate-authority/12345678-1234-1234-1234-123456789012"
 * };
 * const command = new RestoreMemberCertificateAuthorityCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class RestoreMemberCertificateAuthorityCommand extends command<RestoreMemberCertificateAuthorityCommandInput, RestoreMemberCertificateAuthorityCommandOutput>(
  _ep2,
  _mw0,
  "RestoreMemberCertificateAuthority",
  RestoreMemberCertificateAuthority$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RestoreMemberCertificateAuthorityInput;
      output: {};
    };
    sdk: {
      input: RestoreMemberCertificateAuthorityCommandInput;
      output: RestoreMemberCertificateAuthorityCommandOutput;
    };
  };
}
