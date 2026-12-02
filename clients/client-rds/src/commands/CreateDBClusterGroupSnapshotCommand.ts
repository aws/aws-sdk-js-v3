// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateDBClusterGroupSnapshotMessage, CreateDBClusterGroupSnapshotResult } from "../models/models_0";
import { CreateDBClusterGroupSnapshot$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateDBClusterGroupSnapshotCommand}.
 */
export interface CreateDBClusterGroupSnapshotCommandInput extends CreateDBClusterGroupSnapshotMessage {}
/**
 * @public
 *
 * The output of {@link CreateDBClusterGroupSnapshotCommand}.
 */
export interface CreateDBClusterGroupSnapshotCommandOutput extends CreateDBClusterGroupSnapshotResult, __MetadataBearer {}

/**
 * <p>Creates a snapshot of a DB cluster group. The snapshot contains a consistent snapshot of each member DB cluster.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, CreateDBClusterGroupSnapshotCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, CreateDBClusterGroupSnapshotCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // CreateDBClusterGroupSnapshotMessage
 *   DBClusterGroupIdentifier: "STRING_VALUE", // required
 *   DBClusterGroupSnapshotIdentifier: "STRING_VALUE", // required
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 * };
 * const command = new CreateDBClusterGroupSnapshotCommand(input);
 * const response = await client.send(command);
 * // { // CreateDBClusterGroupSnapshotResult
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
 * @param CreateDBClusterGroupSnapshotCommandInput - {@link CreateDBClusterGroupSnapshotCommandInput}
 * @returns {@link CreateDBClusterGroupSnapshotCommandOutput}
 * @see {@link CreateDBClusterGroupSnapshotCommandInput} for command's `input` shape.
 * @see {@link CreateDBClusterGroupSnapshotCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DBClusterGroupNotFoundFault} (client fault)
 *  <p>The specified DB cluster group wasn't found. Verify that the DB cluster group identifier is correct.</p>
 *
 * @throws {@link DBClusterGroupSnapshotAlreadyExistsFault} (client fault)
 *  <p>A DB cluster group snapshot with the specified identifier already exists.</p>
 *
 * @throws {@link DBClusterGroupSnapshotQuotaExceededFault} (client fault)
 *  <p>The request would result in you exceeding the allowed number of DB cluster group snapshots. Delete DB cluster group snapshots that you no longer need, or request a quota increase.</p>
 *
 * @throws {@link InvalidDBClusterGroupStateFault} (client fault)
 *  <p>The DB cluster group isn't in a valid state.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To create a DB cluster group snapshot
 * ```javascript
 * // The following example creates a manual snapshot of a DB cluster group and its member DB clusters. The response doesn't list the member DB cluster snapshots yet. To see them, use DescribeDBClusterGroupSnapshots.
 * const input = {
 *   DBClusterGroupIdentifier: "mydbclustergroup",
 *   DBClusterGroupSnapshotIdentifier: "mydbclustergroup-snapshot"
 * };
 * const command = new CreateDBClusterGroupSnapshotCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DBClusterGroupSnapshot: {
 *     DBClusterGroupIdentifier: "mydbclustergroup",
 *     DBClusterGroupMemberSnapshots:     [],
 *     DBClusterGroupResourceId: "clustergroup-0123456789abcdef0123456789abcdef",
 *     DBClusterGroupSnapshotArn: "arn:aws:rds:aa-example-1:111122223333:cluster-group-snapshot:clustergroupsnapshot-0123456789abcdef0123456789abcdef",
 *     DBClusterGroupSnapshotIdentifier: "mydbclustergroup-snapshot",
 *     Engine: "aurora-mysql",
 *     PreferredBackupWindow: "03:00-03:30",
 *     SnapshotCreateTime: "2026-11-30T20:54:14.648Z",
 *     SnapshotType: "manual",
 *     Status: "creating",
 *     TagList:     []
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateDBClusterGroupSnapshotCommand extends command<CreateDBClusterGroupSnapshotCommandInput, CreateDBClusterGroupSnapshotCommandOutput>(
  _ep0,
  _mw0,
  "CreateDBClusterGroupSnapshot",
  CreateDBClusterGroupSnapshot$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateDBClusterGroupSnapshotMessage;
      output: CreateDBClusterGroupSnapshotResult;
    };
    sdk: {
      input: CreateDBClusterGroupSnapshotCommandInput;
      output: CreateDBClusterGroupSnapshotCommandOutput;
    };
  };
}
