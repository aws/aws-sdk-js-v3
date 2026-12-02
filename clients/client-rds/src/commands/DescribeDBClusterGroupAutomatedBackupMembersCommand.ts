// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeDBClusterGroupAutomatedBackupMembersMessage,
  DescribeDBClusterGroupAutomatedBackupMembersResponse,
} from "../models/models_0";
import { DescribeDBClusterGroupAutomatedBackupMembers$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeDBClusterGroupAutomatedBackupMembersCommand}.
 */
export interface DescribeDBClusterGroupAutomatedBackupMembersCommandInput extends DescribeDBClusterGroupAutomatedBackupMembersMessage {}
/**
 * @public
 *
 * The output of {@link DescribeDBClusterGroupAutomatedBackupMembersCommand}.
 */
export interface DescribeDBClusterGroupAutomatedBackupMembersCommandOutput extends DescribeDBClusterGroupAutomatedBackupMembersResponse, __MetadataBearer {}

/**
 * <p>Returns the DB clusters that were members of a DB cluster group at a specified point in time, from the automated backups of the DB cluster group, and the time interval during which each DB cluster was a member. Use this operation to find the DB clusters that you can restore to that point in time.</p> <p>You must specify <code>RestoreToTime</code>, and either <code>DBClusterGroupIdentifier</code> or <code>DBClusterGroupResourceId</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, DescribeDBClusterGroupAutomatedBackupMembersCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, DescribeDBClusterGroupAutomatedBackupMembersCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // DescribeDBClusterGroupAutomatedBackupMembersMessage
 *   DBClusterGroupIdentifier: "STRING_VALUE",
 *   DBClusterGroupResourceId: "STRING_VALUE",
 *   DBClusterResourceId: "STRING_VALUE",
 *   RestoreToTime: new Date("TIMESTAMP"),
 *   MaxRecords: Number("int"),
 *   Marker: "STRING_VALUE",
 * };
 * const command = new DescribeDBClusterGroupAutomatedBackupMembersCommand(input);
 * const response = await client.send(command);
 * // { // DescribeDBClusterGroupAutomatedBackupMembersResponse
 * //   DBClusterGroupAutomatedBackupMembers: [ // DBClusterGroupAutomatedBackupMemberList
 * //     { // DBClusterGroupAutomatedBackupMember
 * //       DBClusterIdentifier: "STRING_VALUE",
 * //       DBClusterResourceId: "STRING_VALUE",
 * //       KmsKeyId: "STRING_VALUE",
 * //       StorageEncryptionType: "none" || "sse-kms" || "sse-rds",
 * //       EnableIAMDatabaseAuthentication: true || false,
 * //       EngineVersion: "STRING_VALUE",
 * //       MembershipInterval: { // MembershipInterval
 * //         Start: new Date("TIMESTAMP"),
 * //         End: new Date("TIMESTAMP"),
 * //       },
 * //     },
 * //   ],
 * //   Marker: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeDBClusterGroupAutomatedBackupMembersCommandInput - {@link DescribeDBClusterGroupAutomatedBackupMembersCommandInput}
 * @returns {@link DescribeDBClusterGroupAutomatedBackupMembersCommandOutput}
 * @see {@link DescribeDBClusterGroupAutomatedBackupMembersCommandInput} for command's `input` shape.
 * @see {@link DescribeDBClusterGroupAutomatedBackupMembersCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DBClusterGroupAutomatedBackupNotFoundFault} (client fault)
 *  <p>The specified automated backup of the DB cluster group wasn't found. Verify that the DB cluster group identifier or resource ID is correct.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To list the member DB clusters of a DB cluster group at a point in time
 * ```javascript
 * // The following example lists the DB clusters that were members of a DB cluster group at the specified time, from its automated backups.
 * const input = {
 *   DBClusterGroupResourceId: "clustergroup-0123456789abcdef0123456789abcdef",
 *   RestoreToTime: "2026-12-01T09:00:00.000Z"
 * };
 * const command = new DescribeDBClusterGroupAutomatedBackupMembersCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DBClusterGroupAutomatedBackupMembers: [
 *     {
 *       DBClusterIdentifier: "mydbcluster1",
 *       DBClusterResourceId: "cluster-ABCDEFGHIJKLMNOPQRSTUVWXY1",
 *       EnableIAMDatabaseAuthentication: false,
 *       EngineVersion: "8.4.mysql_aurora.8.4.900",
 *       KmsKeyId: "arn:aws:kms:aa-example-1:111122223333:key/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111"
 *     },
 *     {
 *       DBClusterIdentifier: "mydbcluster2",
 *       DBClusterResourceId: "cluster-ABCDEFGHIJKLMNOPQRSTUVWXY2",
 *       EnableIAMDatabaseAuthentication: false,
 *       EngineVersion: "8.4.mysql_aurora.8.4.900",
 *       KmsKeyId: "arn:aws:kms:aa-example-1:111122223333:key/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeDBClusterGroupAutomatedBackupMembersCommand extends command<DescribeDBClusterGroupAutomatedBackupMembersCommandInput, DescribeDBClusterGroupAutomatedBackupMembersCommandOutput>(
  _ep0,
  _mw0,
  "DescribeDBClusterGroupAutomatedBackupMembers",
  DescribeDBClusterGroupAutomatedBackupMembers$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeDBClusterGroupAutomatedBackupMembersMessage;
      output: DescribeDBClusterGroupAutomatedBackupMembersResponse;
    };
    sdk: {
      input: DescribeDBClusterGroupAutomatedBackupMembersCommandInput;
      output: DescribeDBClusterGroupAutomatedBackupMembersCommandOutput;
    };
  };
}
