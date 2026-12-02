// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeDBClusterGroupSnapshotsMessage,
  DescribeDBClusterGroupSnapshotsResponse,
} from "../models/models_0";
import { DescribeDBClusterGroupSnapshots$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeDBClusterGroupSnapshotsCommand}.
 */
export interface DescribeDBClusterGroupSnapshotsCommandInput extends DescribeDBClusterGroupSnapshotsMessage {}
/**
 * @public
 *
 * The output of {@link DescribeDBClusterGroupSnapshotsCommand}.
 */
export interface DescribeDBClusterGroupSnapshotsCommandOutput extends DescribeDBClusterGroupSnapshotsResponse, __MetadataBearer {}

/**
 * <p>Returns information about DB cluster group snapshots.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, DescribeDBClusterGroupSnapshotsCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, DescribeDBClusterGroupSnapshotsCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // DescribeDBClusterGroupSnapshotsMessage
 *   DBClusterGroupIdentifier: "STRING_VALUE",
 *   DBClusterGroupSnapshotIdentifier: "STRING_VALUE",
 *   SnapshotType: "manual" || "automated" || "awsbackup",
 *   MaxRecords: Number("int"),
 *   Marker: "STRING_VALUE",
 *   Filters: [ // FilterList
 *     { // Filter
 *       Name: "STRING_VALUE", // required
 *       Values: [ // FilterValueList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 * };
 * const command = new DescribeDBClusterGroupSnapshotsCommand(input);
 * const response = await client.send(command);
 * // { // DescribeDBClusterGroupSnapshotsResponse
 * //   DBClusterGroupSnapshots: [ // DBClusterGroupSnapshotList
 * //     { // DBClusterGroupSnapshot
 * //       DBClusterGroupSnapshotIdentifier: "STRING_VALUE",
 * //       DBClusterGroupIdentifier: "STRING_VALUE",
 * //       DBClusterGroupResourceId: "STRING_VALUE",
 * //       DBClusterGroupSnapshotArn: "STRING_VALUE",
 * //       SnapshotType: "manual" || "automated" || "awsbackup",
 * //       SnapshotCreateTime: new Date("TIMESTAMP"),
 * //       Engine: "aurora-postgresql" || "aurora-mysql",
 * //       Status: "available" || "creating" || "deleting" || "failed",
 * //       SnapshotDatabaseTime: new Date("TIMESTAMP"),
 * //       DBClusterGroupMemberSnapshots: [ // DBClusterGroupMemberSnapshotList
 * //         { // DBClusterGroupMemberSnapshot
 * //           DBClusterIdentifier: "STRING_VALUE",
 * //           DBClusterResourceId: "STRING_VALUE",
 * //           KmsKeyId: "STRING_VALUE",
 * //           EngineVersion: "STRING_VALUE",
 * //           StorageEncryptionType: "none" || "sse-kms" || "sse-rds",
 * //         },
 * //       ],
 * //       BackupRetentionPeriod: Number("int"),
 * //       PreferredBackupWindow: "STRING_VALUE",
 * //       AdminUsername: "STRING_VALUE",
 * //       TagList: [ // TagList
 * //         { // Tag
 * //           Key: "STRING_VALUE",
 * //           Value: "STRING_VALUE",
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   Marker: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeDBClusterGroupSnapshotsCommandInput - {@link DescribeDBClusterGroupSnapshotsCommandInput}
 * @returns {@link DescribeDBClusterGroupSnapshotsCommandOutput}
 * @see {@link DescribeDBClusterGroupSnapshotsCommandInput} for command's `input` shape.
 * @see {@link DescribeDBClusterGroupSnapshotsCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DBClusterGroupSnapshotNotFoundFault} (client fault)
 *  <p>The specified DB cluster group snapshot wasn't found. Verify that the DB cluster group snapshot identifier is correct.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To describe the manual snapshots of a DB cluster group
 * ```javascript
 * // The following example retrieves the manual snapshots of a DB cluster group.
 * const input = {
 *   DBClusterGroupIdentifier: "mydbclustergroup",
 *   SnapshotType: "manual"
 * };
 * const command = new DescribeDBClusterGroupSnapshotsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DBClusterGroupSnapshots: [
 *     {
 *       DBClusterGroupIdentifier: "mydbclustergroup",
 *       DBClusterGroupMemberSnapshots: [
 *         {
 *           DBClusterIdentifier: "mydbcluster1",
 *           DBClusterResourceId: "cluster-ABCDEFGHIJKLMNOPQRSTUVWXY1",
 *           EngineVersion: "8.4.mysql_aurora.8.4.900",
 *           KmsKeyId: "arn:aws:kms:aa-example-1:111122223333:key/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *           StorageEncryptionType: "sse-kms"
 *         },
 *         {
 *           DBClusterIdentifier: "mydbcluster2",
 *           DBClusterResourceId: "cluster-ABCDEFGHIJKLMNOPQRSTUVWXY2",
 *           EngineVersion: "8.4.mysql_aurora.8.4.900",
 *           KmsKeyId: "arn:aws:kms:aa-example-1:111122223333:key/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *           StorageEncryptionType: "sse-kms"
 *         }
 *       ],
 *       DBClusterGroupResourceId: "clustergroup-0123456789abcdef0123456789abcdef",
 *       DBClusterGroupSnapshotArn: "arn:aws:rds:aa-example-1:111122223333:cluster-group-snapshot:clustergroupsnapshot-0123456789abcdef0123456789abcdef",
 *       DBClusterGroupSnapshotIdentifier: "mydbclustergroup-snapshot",
 *       Engine: "aurora-mysql",
 *       PreferredBackupWindow: "03:00-03:30",
 *       SnapshotCreateTime: "2026-11-30T20:54:14.648Z",
 *       SnapshotDatabaseTime: "2026-11-30T20:50:00.000Z",
 *       SnapshotType: "manual",
 *       Status: "available",
 *       TagList:       []
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeDBClusterGroupSnapshotsCommand extends command<DescribeDBClusterGroupSnapshotsCommandInput, DescribeDBClusterGroupSnapshotsCommandOutput>(
  _ep0,
  _mw0,
  "DescribeDBClusterGroupSnapshots",
  DescribeDBClusterGroupSnapshots$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeDBClusterGroupSnapshotsMessage;
      output: DescribeDBClusterGroupSnapshotsResponse;
    };
    sdk: {
      input: DescribeDBClusterGroupSnapshotsCommandInput;
      output: DescribeDBClusterGroupSnapshotsCommandOutput;
    };
  };
}
