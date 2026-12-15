// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeDBClusterSnapshotDataGroupsMessage,
  DescribeDBClusterSnapshotDataGroupsResponse,
} from "../models/models_0";
import { DescribeDBClusterSnapshotDataGroups$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeDBClusterSnapshotDataGroupsCommand}.
 */
export interface DescribeDBClusterSnapshotDataGroupsCommandInput extends DescribeDBClusterSnapshotDataGroupsMessage {}
/**
 * @public
 *
 * The output of {@link DescribeDBClusterSnapshotDataGroupsCommand}.
 */
export interface DescribeDBClusterSnapshotDataGroupsCommandOutput extends DescribeDBClusterSnapshotDataGroupsResponse, __MetadataBearer {}

/**
 * <p>Returns information about the data groups in DB cluster snapshots.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, DescribeDBClusterSnapshotDataGroupsCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, DescribeDBClusterSnapshotDataGroupsCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // DescribeDBClusterSnapshotDataGroupsMessage
 *   DBClusterSnapshotIdentifier: "STRING_VALUE",
 *   DataGroupIdentifier: "STRING_VALUE",
 *   MaxRecords: Number("int"),
 *   Marker: "STRING_VALUE",
 * };
 * const command = new DescribeDBClusterSnapshotDataGroupsCommand(input);
 * const response = await client.send(command);
 * // { // DescribeDBClusterSnapshotDataGroupsResponse
 * //   DBClusterSnapshotDataGroups: [ // DBClusterSnapshotDataGroupsList
 * //     { // DBClusterSnapshotDataGroup
 * //       DBClusterSnapshotIdentifier: "STRING_VALUE",
 * //       DBClusterIdentifier: "STRING_VALUE",
 * //       DataGroupName: "STRING_VALUE",
 * //       DataGroupIdentifier: "STRING_VALUE",
 * //       DBClusterSnapshotCreateTime: new Date("TIMESTAMP"),
 * //       KmsKeyId: "STRING_VALUE",
 * //       AdditionalEncryptionContext: { // EncryptionContextMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //       StorageEncryptionType: "none" || "sse-kms" || "sse-rds",
 * //     },
 * //   ],
 * //   Marker: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeDBClusterSnapshotDataGroupsCommandInput - {@link DescribeDBClusterSnapshotDataGroupsCommandInput}
 * @returns {@link DescribeDBClusterSnapshotDataGroupsCommandOutput}
 * @see {@link DescribeDBClusterSnapshotDataGroupsCommandInput} for command's `input` shape.
 * @see {@link DescribeDBClusterSnapshotDataGroupsCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DBClusterSnapshotDataGroupNotFoundFault} (client fault)
 *  <p>Amazon RDS couldn't find the specified data group in the DB cluster snapshot.</p>
 *
 * @throws {@link DBClusterSnapshotNotFoundFault} (client fault)
 *  <p> <code>DBClusterSnapshotIdentifier</code> doesn't refer to an existing DB cluster snapshot.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To describe the data groups in a DB cluster snapshot
 * ```javascript
 * // The following AWS CLI example describes the data groups in the DB cluster snapshot my-cluster-snapshot.
 * const input = {
 *   DBClusterSnapshotIdentifier: "my-cluster-snapshot"
 * };
 * const command = new DescribeDBClusterSnapshotDataGroupsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DBClusterSnapshotDataGroups: [
 *     {
 *       AdditionalEncryptionContext: {
 *         team: "dev"
 *       },
 *       DBClusterIdentifier: "my-cluster",
 *       DBClusterSnapshotCreateTime: "2026-12-02T18:05:42.117Z",
 *       DBClusterSnapshotIdentifier: "my-cluster-snapshot",
 *       DataGroupIdentifier: "dg-a1b2c3d4-5678-90ab-cdef-0123456789ab",
 *       DataGroupName: "tenanta",
 *       KmsKeyId: "arn:aws:kms:aa-example-1:111122223333:key/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *       StorageEncryptionType: "sse-kms"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeDBClusterSnapshotDataGroupsCommand extends command<DescribeDBClusterSnapshotDataGroupsCommandInput, DescribeDBClusterSnapshotDataGroupsCommandOutput>(
  _ep0,
  _mw0,
  "DescribeDBClusterSnapshotDataGroups",
  DescribeDBClusterSnapshotDataGroups$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeDBClusterSnapshotDataGroupsMessage;
      output: DescribeDBClusterSnapshotDataGroupsResponse;
    };
    sdk: {
      input: DescribeDBClusterSnapshotDataGroupsCommandInput;
      output: DescribeDBClusterSnapshotDataGroupsCommandOutput;
    };
  };
}
