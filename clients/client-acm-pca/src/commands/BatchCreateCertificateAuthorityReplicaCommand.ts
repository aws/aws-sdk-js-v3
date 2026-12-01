// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  BatchCreateCertificateAuthorityReplicaRequest,
  BatchCreateCertificateAuthorityReplicaResponse,
} from "../models/models_0";
import { BatchCreateCertificateAuthorityReplica$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchCreateCertificateAuthorityReplicaCommand}.
 */
export interface BatchCreateCertificateAuthorityReplicaCommandInput extends BatchCreateCertificateAuthorityReplicaRequest {}
/**
 * @public
 *
 * The output of {@link BatchCreateCertificateAuthorityReplicaCommand}.
 */
export interface BatchCreateCertificateAuthorityReplicaCommandOutput extends BatchCreateCertificateAuthorityReplicaResponse, __MetadataBearer {}

/**
 * <p>Creates replicas of an <code>ACTIVE</code> multi-Region private certificate authority (CA) in up to 20 Amazon Web Services Regions. Call this operation in the Region of the primary CA. Each replica has the same Amazon Resource Name (ARN) as the primary CA, except for the Region, and counts against the CA quota of its Region.</p> <p>If the request is not valid, for example because the primary CA is not <code>ACTIVE</code>, the operation returns an error and creates no replicas.</p> <p>Amazon Web Services Private CA processes each Region independently and lists the results under <code>Successful</code> or <code>Failed</code>. For more information about failure reasons, see <code>FailedReplica</code>.</p> <p>To use this operation, you must have the <code>acm-pca:CreateCertificateAuthorityReplica</code> permission on the primary CA, and the <code>acm-pca:CreateCertificateAuthority</code> permission in each replica Region. If you tag the replicas, you must also have the <code>acm-pca:TagCertificateAuthority</code> permission in each replica Region. Amazon Web Services Private CA checks <code>acm-pca:CreateCertificateAuthorityReplica</code> once for each replica. If any replica is denied, the whole request is denied and Amazon Web Services Private CA creates no replicas.</p> <p>Amazon Web Services Private CA creates replicas asynchronously. To check the status of each replica, use the <code>ListCertificateAuthorityReplicas</code> operation.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMPCAClient, BatchCreateCertificateAuthorityReplicaCommand } from "@aws-sdk/client-acm-pca"; // ES Modules import
 * // const { ACMPCAClient, BatchCreateCertificateAuthorityReplicaCommand } = require("@aws-sdk/client-acm-pca"); // CommonJS import
 * // import type { ACMPCAClientConfig } from "@aws-sdk/client-acm-pca";
 * const config = {}; // type is ACMPCAClientConfig
 * const client = new ACMPCAClient(config);
 * const input = { // BatchCreateCertificateAuthorityReplicaRequest
 *   CertificateAuthorityArn: "STRING_VALUE", // required
 *   Replicas: [ // BatchCreateCertificateAuthorityReplicaRequestEntryList // required
 *     { // BatchCreateCertificateAuthorityReplicaRequestEntry
 *       ReplicaRegion: "STRING_VALUE", // required
 *       Tags: [ // TagList
 *         { // Tag
 *           Key: "STRING_VALUE", // required
 *           Value: "STRING_VALUE",
 *         },
 *       ],
 *       IdempotencyToken: "STRING_VALUE", // required
 *     },
 *   ],
 * };
 * const command = new BatchCreateCertificateAuthorityReplicaCommand(input);
 * const response = await client.send(command);
 * // { // BatchCreateCertificateAuthorityReplicaResponse
 * //   Successful: [ // Replicas
 * //     { // Replica
 * //       Arn: "STRING_VALUE",
 * //       Region: "STRING_VALUE",
 * //       Status: "CREATING" || "PENDING_CERTIFICATE" || "ACTIVE" || "DELETED" || "DISABLED" || "EXPIRED" || "FAILED",
 * //       FailureReason: "REQUEST_TIMED_OUT" || "UNSUPPORTED_ALGORITHM" || "OTHER",
 * //     },
 * //   ],
 * //   Failed: [ // FailedReplicas
 * //     { // FailedReplica
 * //       Region: "STRING_VALUE", // required
 * //       FailureReason: "REQUEST_TIMED_OUT" || "LIMIT_EXCEEDED" || "INVALID_TAG" || "CONFLICT" || "REQUEST_IN_PROGRESS" || "OTHER", // required
 * //       Message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchCreateCertificateAuthorityReplicaCommandInput - {@link BatchCreateCertificateAuthorityReplicaCommandInput}
 * @returns {@link BatchCreateCertificateAuthorityReplicaCommandOutput}
 * @see {@link BatchCreateCertificateAuthorityReplicaCommandInput} for command's `input` shape.
 * @see {@link BatchCreateCertificateAuthorityReplicaCommandOutput} for command's `response` shape.
 * @see {@link ACMPCAClientResolvedConfig | config} for ACMPCAClient's `config` shape.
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
export class BatchCreateCertificateAuthorityReplicaCommand extends command<BatchCreateCertificateAuthorityReplicaCommandInput, BatchCreateCertificateAuthorityReplicaCommandOutput>(
  _ep0,
  _mw0,
  "BatchCreateCertificateAuthorityReplica",
  BatchCreateCertificateAuthorityReplica$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchCreateCertificateAuthorityReplicaRequest;
      output: BatchCreateCertificateAuthorityReplicaResponse;
    };
    sdk: {
      input: BatchCreateCertificateAuthorityReplicaCommandInput;
      output: BatchCreateCertificateAuthorityReplicaCommandOutput;
    };
  };
}
