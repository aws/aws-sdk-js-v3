// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  ListCertificateAuthorityAssociationsRequest,
  ListCertificateAuthorityAssociationsResponse,
} from "../models/models_0";
import { ListCertificateAuthorityAssociations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListCertificateAuthorityAssociationsCommand}.
 */
export interface ListCertificateAuthorityAssociationsCommandInput extends ListCertificateAuthorityAssociationsRequest {}
/**
 * @public
 *
 * The output of {@link ListCertificateAuthorityAssociationsCommand}.
 */
export interface ListCertificateAuthorityAssociationsCommandOutput extends ListCertificateAuthorityAssociationsResponse, __MetadataBearer {}

/**
 * <p>Lists the resource associations for a service-affiliated private certificate authority (CA). Each entry pairs the private CA with an associated Amazon Web Services resource. The results can be paginated.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMPCAClient, ListCertificateAuthorityAssociationsCommand } from "@aws-sdk/client-acm-pca"; // ES Modules import
 * // const { ACMPCAClient, ListCertificateAuthorityAssociationsCommand } = require("@aws-sdk/client-acm-pca"); // CommonJS import
 * // import type { ACMPCAClientConfig } from "@aws-sdk/client-acm-pca";
 * const config = {}; // type is ACMPCAClientConfig
 * const client = new ACMPCAClient(config);
 * const input = { // ListCertificateAuthorityAssociationsRequest
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   CertificateAuthorityArn: "STRING_VALUE", // required
 * };
 * const command = new ListCertificateAuthorityAssociationsCommand(input);
 * const response = await client.send(command);
 * // { // ListCertificateAuthorityAssociationsResponse
 * //   NextToken: "STRING_VALUE",
 * //   Associations: [ // AssociationList
 * //     { // Association
 * //       CertificateAuthorityArn: "STRING_VALUE",
 * //       AssociatedResourceArn: "STRING_VALUE",
 * //       CreatedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   ServiceAffiliation: { // ServiceAffiliation
 * //     ServiceAffiliationCode: "STRING_VALUE", // required
 * //   },
 * // };
 *
 * ```
 *
 * @param ListCertificateAuthorityAssociationsCommandInput - {@link ListCertificateAuthorityAssociationsCommandInput}
 * @returns {@link ListCertificateAuthorityAssociationsCommandOutput}
 * @see {@link ListCertificateAuthorityAssociationsCommandInput} for command's `input` shape.
 * @see {@link ListCertificateAuthorityAssociationsCommandOutput} for command's `response` shape.
 * @see {@link ACMPCAClientResolvedConfig | config} for ACMPCAClient's `config` shape.
 *
 * @throws {@link InvalidArnException} (client fault)
 *  <p>The requested Amazon Resource Name (ARN) does not refer to an existing resource.</p>
 *
 * @throws {@link InvalidNextTokenException} (client fault)
 *  <p>The token specified in the <code>NextToken</code> argument is not valid. Use the token returned from your previous call to <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListCertificateAuthorities.html">ListCertificateAuthorities</a>.</p>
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
export class ListCertificateAuthorityAssociationsCommand extends command<ListCertificateAuthorityAssociationsCommandInput, ListCertificateAuthorityAssociationsCommandOutput>(
  _ep0,
  _mw0,
  "ListCertificateAuthorityAssociations",
  ListCertificateAuthorityAssociations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListCertificateAuthorityAssociationsRequest;
      output: ListCertificateAuthorityAssociationsResponse;
    };
    sdk: {
      input: ListCertificateAuthorityAssociationsCommandInput;
      output: ListCertificateAuthorityAssociationsCommandOutput;
    };
  };
}
