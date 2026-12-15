// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateCertificateAuthorityAssociationRequest } from "../models/models_0";
import { CreateCertificateAuthorityAssociation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateCertificateAuthorityAssociationCommand}.
 */
export interface CreateCertificateAuthorityAssociationCommandInput extends CreateCertificateAuthorityAssociationRequest {}
/**
 * @public
 *
 * The output of {@link CreateCertificateAuthorityAssociationCommand}.
 */
export interface CreateCertificateAuthorityAssociationCommandOutput extends __MetadataBearer {}

/**
 * <p>Associates an Amazon Web Services resource with a service-affiliated private certificate authority (CA), authorizing the affiliated Amazon Web Services service to use the CA to issue certificates for that resource. The association is identified by the private CA and the Amazon Resource Name (ARN) of the associated resource. This operation is idempotent; associating a resource that is already associated with the private CA succeeds.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMPCAClient, CreateCertificateAuthorityAssociationCommand } from "@aws-sdk/client-acm-pca"; // ES Modules import
 * // const { ACMPCAClient, CreateCertificateAuthorityAssociationCommand } = require("@aws-sdk/client-acm-pca"); // CommonJS import
 * // import type { ACMPCAClientConfig } from "@aws-sdk/client-acm-pca";
 * const config = {}; // type is ACMPCAClientConfig
 * const client = new ACMPCAClient(config);
 * const input = { // CreateCertificateAuthorityAssociationRequest
 *   CertificateAuthorityArn: "STRING_VALUE", // required
 *   AssociatedResourceArn: "STRING_VALUE", // required
 * };
 * const command = new CreateCertificateAuthorityAssociationCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param CreateCertificateAuthorityAssociationCommandInput - {@link CreateCertificateAuthorityAssociationCommandInput}
 * @returns {@link CreateCertificateAuthorityAssociationCommandOutput}
 * @see {@link CreateCertificateAuthorityAssociationCommandInput} for command's `input` shape.
 * @see {@link CreateCertificateAuthorityAssociationCommandOutput} for command's `response` shape.
 * @see {@link ACMPCAClientResolvedConfig | config} for ACMPCAClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request was rejected because it conflicts with the current state of the specified resource.</p>
 *
 * @throws {@link InvalidArgsException} (client fault)
 *  <p>One or more of the specified arguments was not valid.</p>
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
export class CreateCertificateAuthorityAssociationCommand extends command<CreateCertificateAuthorityAssociationCommandInput, CreateCertificateAuthorityAssociationCommandOutput>(
  _ep0,
  _mw0,
  "CreateCertificateAuthorityAssociation",
  CreateCertificateAuthorityAssociation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateCertificateAuthorityAssociationRequest;
      output: {};
    };
    sdk: {
      input: CreateCertificateAuthorityAssociationCommandInput;
      output: CreateCertificateAuthorityAssociationCommandOutput;
    };
  };
}
