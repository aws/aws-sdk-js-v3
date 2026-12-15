// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteDBClusterGroupMessage, DeleteDBClusterGroupResult } from "../models/models_0";
import { DeleteDBClusterGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteDBClusterGroupCommand}.
 */
export interface DeleteDBClusterGroupCommandInput extends DeleteDBClusterGroupMessage {}
/**
 * @public
 *
 * The output of {@link DeleteDBClusterGroupCommand}.
 */
export interface DeleteDBClusterGroupCommandOutput extends DeleteDBClusterGroupResult, __MetadataBearer {}

/**
 * <p>Deletes a DB cluster group. You can't delete a DB cluster group that has deletion protection enabled.</p> <p>Remove all DB clusters from the DB cluster group with <code>RemoveDBClusterFromDBClusterGroup</code> before you delete it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, DeleteDBClusterGroupCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, DeleteDBClusterGroupCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // DeleteDBClusterGroupMessage
 *   DBClusterGroupIdentifier: "STRING_VALUE", // required
 *   DeleteAutomatedBackups: true || false,
 * };
 * const command = new DeleteDBClusterGroupCommand(input);
 * const response = await client.send(command);
 * // { // DeleteDBClusterGroupResult
 * //   DBClusterGroup: { // DBClusterGroup
 * //     DBClusterGroupIdentifier: "STRING_VALUE",
 * //     DBClusterGroupResourceId: "STRING_VALUE",
 * //     DBClusterGroupArn: "STRING_VALUE",
 * //     Status: "creating" || "available" || "deleting" || "modifying" || "incompatible-restore" || "upgrading",
 * //     Engine: "STRING_VALUE",
 * //     MinEngineVersion: "STRING_VALUE",
 * //     MaxEngineVersion: "STRING_VALUE",
 * //     PendingModifiedValues: { // DBClusterGroupPendingModifiedValues
 * //       EngineVersion: "STRING_VALUE",
 * //     },
 * //     PreferredMaintenanceWindow: "STRING_VALUE",
 * //     CopyTagsToSnapshot: true || false,
 * //     PreferredBackupWindow: "STRING_VALUE",
 * //     BackupRetentionPeriod: Number("int"),
 * //     EarliestRestorableTime: new Date("TIMESTAMP"),
 * //     LatestRestorableTime: new Date("TIMESTAMP"),
 * //     DBClusterGroupCreateTime: new Date("TIMESTAMP"),
 * //     DeletionProtection: true || false,
 * //     RoutingEnabled: true || false,
 * //     RoutingEndpointConfigurationInfo: { // RoutingEndpointConfigurationInfo
 * //       VpcSubnetIds: [ // SubnetIdentifierList
 * //         "STRING_VALUE",
 * //       ],
 * //       VpcSecurityGroupIds: [ // VpcSecurityGroupIdList
 * //         "STRING_VALUE",
 * //       ],
 * //       NetworkType: "IPV4" || "IPV6" || "DUAL",
 * //       Status: "available" || "modifying" || "incompatible-network" || "insufficient-resource-limits" || "creating" || "deleting",
 * //       Endpoint: "STRING_VALUE",
 * //       ReaderEndpoint: "STRING_VALUE",
 * //       Port: Number("int"),
 * //       VpcId: "STRING_VALUE",
 * //       Parameters: { // RoutingEndpointConfigurationParameterMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //     },
 * //     TagList: [ // TagList
 * //       { // Tag
 * //         Key: "STRING_VALUE",
 * //         Value: "STRING_VALUE",
 * //       },
 * //     ],
 * //     DBClusterGroupMembers: [ // DBClusterGroupMemberList
 * //       { // DBClusterGroupMember
 * //         DBClusterArn: "STRING_VALUE",
 * //       },
 * //     ],
 * //     AdminUsername: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param DeleteDBClusterGroupCommandInput - {@link DeleteDBClusterGroupCommandInput}
 * @returns {@link DeleteDBClusterGroupCommandOutput}
 * @see {@link DeleteDBClusterGroupCommandInput} for command's `input` shape.
 * @see {@link DeleteDBClusterGroupCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DBClusterGroupNotFoundFault} (client fault)
 *  <p>The specified DB cluster group wasn't found. Verify that the DB cluster group identifier is correct.</p>
 *
 * @throws {@link InvalidDBClusterGroupStateFault} (client fault)
 *  <p>The DB cluster group isn't in a valid state.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To delete a DB cluster group
 * ```javascript
 * // The following example deletes a DB cluster group that has no member DB clusters and keeps its automated backups.
 * const input = {
 *   DBClusterGroupIdentifier: "mydbclustergroup",
 *   DeleteAutomatedBackups: false
 * };
 * const command = new DeleteDBClusterGroupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DBClusterGroup: {
 *     BackupRetentionPeriod: 7,
 *     CopyTagsToSnapshot: false,
 *     DBClusterGroupArn: "arn:aws:rds:aa-example-1:111122223333:cluster-group:clustergroup-0123456789abcdef0123456789abcdef",
 *     DBClusterGroupCreateTime: "2026-11-30T18:11:06.854Z",
 *     DBClusterGroupIdentifier: "mydbclustergroup",
 *     DBClusterGroupMembers:     [],
 *     DBClusterGroupResourceId: "clustergroup-0123456789abcdef0123456789abcdef",
 *     DeletionProtection: false,
 *     EarliestRestorableTime: "2026-11-30T18:19:40.926Z",
 *     Engine: "aurora-mysql",
 *     LatestRestorableTime: "2026-12-01T09:05:12.000Z",
 *     PreferredBackupWindow: "03:00-03:30",
 *     PreferredMaintenanceWindow: "Sun:05:00-Sun:05:30",
 *     RoutingEnabled: false,
 *     Status: "deleting",
 *     TagList:     []
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteDBClusterGroupCommand extends command<DeleteDBClusterGroupCommandInput, DeleteDBClusterGroupCommandOutput>(
  _ep0,
  _mw0,
  "DeleteDBClusterGroup",
  DeleteDBClusterGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteDBClusterGroupMessage;
      output: DeleteDBClusterGroupResult;
    };
    sdk: {
      input: DeleteDBClusterGroupCommandInput;
      output: DeleteDBClusterGroupCommandOutput;
    };
  };
}
