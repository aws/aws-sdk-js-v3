// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { MoveDataGroupMessage, MoveDataGroupResult } from "../models/models_1";
import { MoveDataGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link MoveDataGroupCommand}.
 */
export interface MoveDataGroupCommandInput extends MoveDataGroupMessage {}
/**
 * @public
 *
 * The output of {@link MoveDataGroupCommand}.
 */
export interface MoveDataGroupCommandOutput extends MoveDataGroupResult, __MetadataBearer {}

/**
 * <p>Runs one step of moving a data group from its DB cluster to another Aurora DB cluster in the same Amazon Web Services account and Amazon Web Services Region.</p> <p>A move has two steps. First, run <code>prepare-move</code>. When the data group status is <code>ready-to-move</code>, run <code>execute-move</code> with the same target DB cluster to complete the move. To cancel a move before you execute it, run <code>cancel-move</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, MoveDataGroupCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, MoveDataGroupCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // MoveDataGroupMessage
 *   DataGroupIdentifier: "STRING_VALUE", // required
 *   MoveOperation: "prepare-move" || "execute-move" || "cancel-move", // required
 *   TargetDBClusterIdentifier: "STRING_VALUE",
 * };
 * const command = new MoveDataGroupCommand(input);
 * const response = await client.send(command);
 * // { // MoveDataGroupResult
 * //   DataGroup: { // DataGroup
 * //     DBClusterIdentifier: "STRING_VALUE",
 * //     TargetDBClusterIdentifier: "STRING_VALUE",
 * //     DataGroupName: "STRING_VALUE",
 * //     DataGroupIdentifier: "STRING_VALUE",
 * //     DataGroupArn: "STRING_VALUE",
 * //     KmsKeyId: "STRING_VALUE",
 * //     AdditionalEncryptionContext: { // EncryptionContextMap
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //     Status: "creating" || "create-failed" || "active" || "inaccessible-encryption-credentials" || "preparing-for-move" || "cancelling-move" || "ready-to-move" || "move-in-progress" || "deleting" || "restoring" || "modifying",
 * //     Endpoint: "STRING_VALUE",
 * //     ReaderEndpoint: "STRING_VALUE",
 * //     HostedZoneId: "STRING_VALUE",
 * //     TagList: [ // TagList
 * //       { // Tag
 * //         Key: "STRING_VALUE",
 * //         Value: "STRING_VALUE",
 * //       },
 * //     ],
 * //     DataGroupCreateTime: new Date("TIMESTAMP"),
 * //     StorageEncryptionType: "none" || "sse-kms" || "sse-rds",
 * //   },
 * // };
 *
 * ```
 *
 * @param MoveDataGroupCommandInput - {@link MoveDataGroupCommandInput}
 * @returns {@link MoveDataGroupCommandOutput}
 * @see {@link MoveDataGroupCommandInput} for command's `input` shape.
 * @see {@link MoveDataGroupCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DataGroupEndpointQuotaExceededFault} (client fault)
 *  <p>The request would result in you exceeding the allowed number of data group endpoints.</p>
 *
 * @throws {@link DataGroupNameInUseFault} (client fault)
 *  <p>The specified data group name is already in use on the DB cluster. For a move, the name is in use on the target DB cluster.</p>
 *
 * @throws {@link DataGroupNotFoundFault} (client fault)
 *  <p>Amazon RDS couldn't find the specified data group. Verify that the data group identifier is correct.</p>
 *
 * @throws {@link DataGroupQuotaExceededFault} (client fault)
 *  <p>The DB cluster already has the maximum number of data groups. For a move, the target DB cluster already has the maximum number of data groups.</p>
 *
 * @throws {@link DBClusterNotFoundFault} (client fault)
 *  <p> <code>DBClusterIdentifier</code> doesn't refer to an existing DB cluster.</p>
 *
 * @throws {@link InvalidDataGroupStateFault} (client fault)
 *  <p>The data group isn't in a valid state for the requested operation. Wait until the data group is in a valid state and try again.</p>
 *
 * @throws {@link InvalidDBClusterStateFault} (client fault)
 *  <p>The requested operation can't be performed while the cluster is in this state.</p>
 *
 * @throws {@link KMSKeyNotAccessibleFault} (client fault)
 *  <p>An error occurred accessing an Amazon Web Services KMS key.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To prepare to move a data group to another DB cluster
 * ```javascript
 * // The following AWS CLI example prepares to move the data group dg-a1b2c3d4-5678-90ab-cdef-0123456789ab from the DB cluster my-cluster to the DB cluster my-target-cluster. Preparing the move typically takes a few minutes. When the data group status is ready-to-move, run the command again with the execute-move operation to complete the move.
 * const input = {
 *   DataGroupIdentifier: "dg-a1b2c3d4-5678-90ab-cdef-0123456789ab",
 *   MoveOperation: "prepare-move",
 *   TargetDBClusterIdentifier: "my-target-cluster"
 * };
 * const command = new MoveDataGroupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DataGroup: {
 *     AdditionalEncryptionContext: {
 *       team: "dev"
 *     },
 *     DBClusterIdentifier: "my-cluster",
 *     DataGroupArn: "arn:aws:rds:aa-example-1:111122223333:data-group:dg-a1b2c3d4-5678-90ab-cdef-0123456789ab",
 *     DataGroupCreateTime: "2026-12-02T17:20:20.629Z",
 *     DataGroupIdentifier: "dg-a1b2c3d4-5678-90ab-cdef-0123456789ab",
 *     DataGroupName: "tenanta",
 *     Endpoint: "tenantaep.abcdefghijkl.data-group.aa-example-1.rds.amazonaws.com",
 *     HostedZoneId: "Z2R2ITUGPM61AM",
 *     KmsKeyId: "arn:aws:kms:aa-example-1:111122223333:key/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *     ReaderEndpoint: "tenantaep.ro-abcdefghijkl.data-group.aa-example-1.rds.amazonaws.com",
 *     Status: "preparing-for-move",
 *     StorageEncryptionType: "sse-kms",
 *     TagList: [
 *       {
 *         Key: "tenant",
 *         Value: "a"
 *       }
 *     ],
 *     TargetDBClusterIdentifier: "my-target-cluster"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class MoveDataGroupCommand extends command<MoveDataGroupCommandInput, MoveDataGroupCommandOutput>(
  _ep0,
  _mw0,
  "MoveDataGroup",
  MoveDataGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: MoveDataGroupMessage;
      output: MoveDataGroupResult;
    };
    sdk: {
      input: MoveDataGroupCommandInput;
      output: MoveDataGroupCommandOutput;
    };
  };
}
