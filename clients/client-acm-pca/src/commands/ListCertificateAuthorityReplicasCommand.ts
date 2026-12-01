// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  ListCertificateAuthorityReplicasRequest,
  ListCertificateAuthorityReplicasResponse,
} from "../models/models_0";
import { ListCertificateAuthorityReplicas$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListCertificateAuthorityReplicasCommand}.
 */
export interface ListCertificateAuthorityReplicasCommandInput extends ListCertificateAuthorityReplicasRequest {}
/**
 * @public
 *
 * The output of {@link ListCertificateAuthorityReplicasCommand}.
 */
export interface ListCertificateAuthorityReplicasCommandOutput extends ListCertificateAuthorityReplicasResponse, __MetadataBearer {}

/**
 * <p>Lists the replicas of a multi-Region private certificate authority (CA). Call this operation in the Region of the primary CA, and specify the ARN of the primary CA. The response does not include deleted replicas. We recommend using pagination to ensure that the operation returns quickly and successfully. To retrieve additional replicas, use the <code>NextToken</code> value from the response in a subsequent request.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMPCAClient, ListCertificateAuthorityReplicasCommand } from "@aws-sdk/client-acm-pca"; // ES Modules import
 * // const { ACMPCAClient, ListCertificateAuthorityReplicasCommand } = require("@aws-sdk/client-acm-pca"); // CommonJS import
 * // import type { ACMPCAClientConfig } from "@aws-sdk/client-acm-pca";
 * const config = {}; // type is ACMPCAClientConfig
 * const client = new ACMPCAClient(config);
 * const input = { // ListCertificateAuthorityReplicasRequest
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   CertificateAuthorityArn: "STRING_VALUE", // required
 * };
 * const command = new ListCertificateAuthorityReplicasCommand(input);
 * const response = await client.send(command);
 * // { // ListCertificateAuthorityReplicasResponse
 * //   NextToken: "STRING_VALUE",
 * //   Replicas: [ // Replicas
 * //     { // Replica
 * //       Arn: "STRING_VALUE",
 * //       Region: "STRING_VALUE",
 * //       Status: "CREATING" || "PENDING_CERTIFICATE" || "ACTIVE" || "DELETED" || "DISABLED" || "EXPIRED" || "FAILED",
 * //       FailureReason: "REQUEST_TIMED_OUT" || "UNSUPPORTED_ALGORITHM" || "OTHER",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListCertificateAuthorityReplicasCommandInput - {@link ListCertificateAuthorityReplicasCommandInput}
 * @returns {@link ListCertificateAuthorityReplicasCommandOutput}
 * @see {@link ListCertificateAuthorityReplicasCommandInput} for command's `input` shape.
 * @see {@link ListCertificateAuthorityReplicasCommandOutput} for command's `response` shape.
 * @see {@link ACMPCAClientResolvedConfig | config} for ACMPCAClient's `config` shape.
 *
 * @throws {@link InvalidArgsException} (client fault)
 *  <p>One or more of the specified arguments was not valid.</p>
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
export class ListCertificateAuthorityReplicasCommand extends command<ListCertificateAuthorityReplicasCommandInput, ListCertificateAuthorityReplicasCommandOutput>(
  _ep0,
  _mw0,
  "ListCertificateAuthorityReplicas",
  ListCertificateAuthorityReplicas$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListCertificateAuthorityReplicasRequest;
      output: ListCertificateAuthorityReplicasResponse;
    };
    sdk: {
      input: ListCertificateAuthorityReplicasCommandInput;
      output: ListCertificateAuthorityReplicasCommandOutput;
    };
  };
}
