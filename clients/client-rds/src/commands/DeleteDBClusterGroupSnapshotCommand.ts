// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteDBClusterGroupSnapshotMessage, DeleteDBClusterGroupSnapshotResult } from "../models/models_0";
import { DeleteDBClusterGroupSnapshot$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteDBClusterGroupSnapshotCommand}.
 */
export interface DeleteDBClusterGroupSnapshotCommandInput extends DeleteDBClusterGroupSnapshotMessage {}
/**
 * @public
 *
 * The output of {@link DeleteDBClusterGroupSnapshotCommand}.
 */
export interface DeleteDBClusterGroupSnapshotCommandOutput extends DeleteDBClusterGroupSnapshotResult, __MetadataBearer {}

/**
 * <p>Deletes a DB cluster group snapshot.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, DeleteDBClusterGroupSnapshotCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, DeleteDBClusterGroupSnapshotCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // DeleteDBClusterGroupSnapshotMessage
 *   DBClusterGroupSnapshotIdentifier: "STRING_VALUE", // required
 * };
 * const command = new DeleteDBClusterGroupSnapshotCommand(input);
 * const response = await client.send(command);
 * // { // DeleteDBClusterGroupSnapshotResult
 * //   DBClusterGroupSnapshot: { // DBClusterGroupSnapshot
 * //     DBClusterGroupSnapshotIdentifier: "STRING_VALUE",
 * //     DBClusterGroupIdentifier: "STRING_VALUE",
 * //     DBClusterGroupResourceId: "STRING_VALUE",
 * //     DBClusterGroupSnapshotArn: "STRING_VALUE",
 * //     SnapshotType: "manual" || "automated" || "awsbackup",
 * //     SnapshotCreateTime: new Date("TIMESTAMP"),
 * //     Engine: "aurora-postgresql" || "aurora-mysql",
 * //     Status: "available" || "creating" || "deleting" || "failed",
 * //     SnapshotDatabaseTime: new Date("TIMESTAMP"),
 * //     DBClusterGroupMemberSnapshots: [ // DBClusterGroupMemberSnapshotList
 * //       { // DBClusterGroupMemberSnapshot
 * //         DBClusterIdentifier: "STRING_VALUE",
 * //         DBClusterResourceId: "STRING_VALUE",
 * //         KmsKeyId: "STRING_VALUE",
 * //         EngineVersion: "STRING_VALUE",
 * //         StorageEncryptionType: "none" || "sse-kms" || "sse-rds",
 * //       },
 * //     ],
 * //     BackupRetentionPeriod: Number("int"),
 * //     PreferredBackupWindow: "STRING_VALUE",
 * //     AdminUsername: "STRING_VALUE",
 * //     TagList: [ // TagList
 * //       { // Tag
 * //         Key: "STRING_VALUE",
 * //         Value: "STRING_VALUE",
 * //       },
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param DeleteDBClusterGroupSnapshotCommandInput - {@link DeleteDBClusterGroupSnapshotCommandInput}
 * @returns {@link DeleteDBClusterGroupSnapshotCommandOutput}
 * @see {@link DeleteDBClusterGroupSnapshotCommandInput} for command's `input` shape.
 * @see {@link DeleteDBClusterGroupSnapshotCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DBClusterGroupSnapshotNotFoundFault} (client fault)
 *  <p>The specified DB cluster group snapshot wasn't found. Verify that the DB cluster group snapshot identifier is correct.</p>
 *
 * @throws {@link InvalidDBClusterGroupSnapshotStateFault} (client fault)
 *  <p>The DB cluster group snapshot isn't in a valid state.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To delete a DB cluster group snapshot
 * ```javascript
 * // The following example deletes a manual DB cluster group snapshot.
 * const input = {
 *   DBClusterGroupSnapshotIdentifier: "mydbclustergroup-snapshot"
 * };
 * const command = new DeleteDBClusterGroupSnapshotCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DBClusterGroupSnapshot: {
 *     DBClusterGroupIdentifier: "mydbclustergroup",
 *     DBClusterGroupMemberSnapshots: [
 *       {
 *         DBClusterIdentifier: "mydbcluster1",
 *         DBClusterResourceId: "cluster-ABCDEFGHIJKLMNOPQRSTUVWXY1",
 *         EngineVersion: "8.4.mysql_aurora.8.4.900",
 *         KmsKeyId: "arn:aws:kms:aa-example-1:111122223333:key/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *         StorageEncryptionType: "sse-kms"
 *       },
 *       {
 *         DBClusterIdentifier: "mydbcluster2",
 *         DBClusterResourceId: "cluster-ABCDEFGHIJKLMNOPQRSTUVWXY2",
 *         EngineVersion: "8.4.mysql_aurora.8.4.900",
 *         KmsKeyId: "arn:aws:kms:aa-example-1:111122223333:key/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *         StorageEncryptionType: "sse-kms"
 *       }
 *     ],
 *     DBClusterGroupResourceId: "clustergroup-0123456789abcdef0123456789abcdef",
 *     DBClusterGroupSnapshotArn: "arn:aws:rds:aa-example-1:111122223333:cluster-group-snapshot:clustergroupsnapshot-0123456789abcdef0123456789abcdef",
 *     DBClusterGroupSnapshotIdentifier: "mydbclustergroup-snapshot",
 *     Engine: "aurora-mysql",
 *     PreferredBackupWindow: "03:00-03:30",
 *     SnapshotCreateTime: "2026-11-30T20:54:14.648Z",
 *     SnapshotDatabaseTime: "2026-11-30T20:50:00.000Z",
 *     SnapshotType: "manual",
 *     Status: "deleting",
 *     TagList:     []
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteDBClusterGroupSnapshotCommand extends command<DeleteDBClusterGroupSnapshotCommandInput, DeleteDBClusterGroupSnapshotCommandOutput>(
  _ep0,
  _mw0,
  "DeleteDBClusterGroupSnapshot",
  DeleteDBClusterGroupSnapshot$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteDBClusterGroupSnapshotMessage;
      output: DeleteDBClusterGroupSnapshotResult;
    };
    sdk: {
      input: DeleteDBClusterGroupSnapshotCommandInput;
      output: DeleteDBClusterGroupSnapshotCommandOutput;
    };
  };
}
