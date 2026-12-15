// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  CreateCertificateAuthorityReplicaRequest,
  CreateCertificateAuthorityReplicaResponse,
} from "../models/models_0";
import { CreateCertificateAuthorityReplica$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateCertificateAuthorityReplicaCommand}.
 */
export interface CreateCertificateAuthorityReplicaCommandInput extends CreateCertificateAuthorityReplicaRequest {}
/**
 * @public
 *
 * The output of {@link CreateCertificateAuthorityReplicaCommand}.
 */
export interface CreateCertificateAuthorityReplicaCommandOutput extends CreateCertificateAuthorityReplicaResponse, __MetadataBearer {}

/**
 * <p>Creates a replica of an <code>ACTIVE</code> multi-Region private certificate authority (CA) in the Amazon Web Services Region that you specify. Call this operation in the Region of the primary CA. The replica has the same Amazon Resource Name (ARN) as the primary CA, except for the Region, and counts against the CA quota of its Region. If the Region already has a replica, the operation returns a <code>ConflictException</code>.</p> <p>Amazon Web Services Private CA creates the replica in its Region with your credentials. To use this operation, you must also have the <code>acm-pca:CreateCertificateAuthority</code> permission in the replica Region, and the <code>acm-pca:TagCertificateAuthority</code> permission there if you tag the replica.</p> <p>Amazon Web Services Private CA creates replicas asynchronously. To check the status of the replica, use the <code>ListCertificateAuthorityReplicas</code> operation.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ACMPCAClient, CreateCertificateAuthorityReplicaCommand } from "@aws-sdk/client-acm-pca"; // ES Modules import
 * // const { ACMPCAClient, CreateCertificateAuthorityReplicaCommand } = require("@aws-sdk/client-acm-pca"); // CommonJS import
 * // import type { ACMPCAClientConfig } from "@aws-sdk/client-acm-pca";
 * const config = {}; // type is ACMPCAClientConfig
 * const client = new ACMPCAClient(config);
 * const input = { // CreateCertificateAuthorityReplicaRequest
 *   CertificateAuthorityArn: "STRING_VALUE", // required
 *   ReplicaRegion: "STRING_VALUE", // required
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 *   IdempotencyToken: "STRING_VALUE",
 * };
 * const command = new CreateCertificateAuthorityReplicaCommand(input);
 * const response = await client.send(command);
 * // { // CreateCertificateAuthorityReplicaResponse
 * //   Replica: { // Replica
 * //     Arn: "STRING_VALUE",
 * //     Region: "STRING_VALUE",
 * //     Status: "CREATING" || "PENDING_CERTIFICATE" || "ACTIVE" || "DELETED" || "DISABLED" || "EXPIRED" || "FAILED",
 * //     FailureReason: "REQUEST_TIMED_OUT" || "UNSUPPORTED_ALGORITHM" || "OTHER",
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateCertificateAuthorityReplicaCommandInput - {@link CreateCertificateAuthorityReplicaCommandInput}
 * @returns {@link CreateCertificateAuthorityReplicaCommandOutput}
 * @see {@link CreateCertificateAuthorityReplicaCommandInput} for command's `input` shape.
 * @see {@link CreateCertificateAuthorityReplicaCommandOutput} for command's `response` shape.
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
 * @throws {@link InvalidTagException} (client fault)
 *  <p>The tag associated with the CA is not valid. The invalid argument is contained in the message field.</p>
 *
 * @throws {@link LimitExceededException} (client fault)
 *  <p>An Amazon Web Services Private CA quota has been exceeded. See the exception message returned to determine the quota that was exceeded.</p>
 *
 * @throws {@link RequestInProgressException} (client fault)
 *  <p>Your request is already in progress.</p>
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
export class CreateCertificateAuthorityReplicaCommand extends command<CreateCertificateAuthorityReplicaCommandInput, CreateCertificateAuthorityReplicaCommandOutput>(
  _ep0,
  _mw0,
  "CreateCertificateAuthorityReplica",
  CreateCertificateAuthorityReplica$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateCertificateAuthorityReplicaRequest;
      output: CreateCertificateAuthorityReplicaResponse;
    };
    sdk: {
      input: CreateCertificateAuthorityReplicaCommandInput;
      output: CreateCertificateAuthorityReplicaCommandOutput;
    };
  };
}
