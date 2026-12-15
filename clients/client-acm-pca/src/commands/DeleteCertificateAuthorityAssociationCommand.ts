// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteCertificateAuthorityAssociationRequest } from "../models/models_0";
import { DeleteCertificateAuthorityAssociation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteCertificateAuthorityAssociationCommand}.
 */
export interface DeleteCertificateAuthorityAssociationCommandInput extends DeleteCertificateAuthorityAssociationRequest {}
/**
 * @public
 *
 * The output of {@link DeleteCertificateAuthorityAssociationCommand}.
 */
export interface DeleteCertificateAuthorityAssociationCommandOutput extends __MetadataBearer {}

/**
 * <p>Removes the association between an Amazon Web Services resource and a service-affiliated private certificate authority (CA). After the association is removed, the affiliated Amazon Web Services service can no longer use the CA to issue certificates for that resource. This operation is idempotent; removing an association that does not exist succeeds.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMPCAClient, DeleteCertificateAuthorityAssociationCommand } from "@aws-sdk/client-acm-pca"; // ES Modules import
 * // const { ACMPCAClient, DeleteCertificateAuthorityAssociationCommand } = require("@aws-sdk/client-acm-pca"); // CommonJS import
 * // import type { ACMPCAClientConfig } from "@aws-sdk/client-acm-pca";
 * const config = {}; // type is ACMPCAClientConfig
 * const client = new ACMPCAClient(config);
 * const input = { // DeleteCertificateAuthorityAssociationRequest
 *   CertificateAuthorityArn: "STRING_VALUE", // required
 *   AssociatedResourceArn: "STRING_VALUE", // required
 * };
 * const command = new DeleteCertificateAuthorityAssociationCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteCertificateAuthorityAssociationCommandInput - {@link DeleteCertificateAuthorityAssociationCommandInput}
 * @returns {@link DeleteCertificateAuthorityAssociationCommandOutput}
 * @see {@link DeleteCertificateAuthorityAssociationCommandInput} for command's `input` shape.
 * @see {@link DeleteCertificateAuthorityAssociationCommandOutput} for command's `response` shape.
 * @see {@link ACMPCAClientResolvedConfig | config} for ACMPCAClient's `config` shape.
 *
 * @throws {@link InvalidArnException} (client fault)
 *  <p>The requested Amazon Resource Name (ARN) does not refer to an existing resource.</p>
 *
 * @throws {@link InvalidStateException} (client fault)
 *  <p>The state of the private CA does not allow this action to occur.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>A resource such as a private CA, S3 bucket, certificate, audit report, or policy cannot be found.</p>
 *
 * @throws {@link ACMPCAServiceException}
 * <p>Base exception class for all service exceptions from ACMPCA service.</p>
 *
 *
 * @public
 */
export class DeleteCertificateAuthorityAssociationCommand extends command<DeleteCertificateAuthorityAssociationCommandInput, DeleteCertificateAuthorityAssociationCommandOutput>(
  _ep0,
  _mw0,
  "DeleteCertificateAuthorityAssociation",
  DeleteCertificateAuthorityAssociation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteCertificateAuthorityAssociationRequest;
      output: {};
    };
    sdk: {
      input: DeleteCertificateAuthorityAssociationCommandInput;
      output: DeleteCertificateAuthorityAssociationCommandOutput;
    };
  };
}
