// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ModifyDBClusterGroupMessage, ModifyDBClusterGroupResult } from "../models/models_1";
import { ModifyDBClusterGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ModifyDBClusterGroupCommand}.
 */
export interface ModifyDBClusterGroupCommandInput extends ModifyDBClusterGroupMessage {}
/**
 * @public
 *
 * The output of {@link ModifyDBClusterGroupCommand}.
 */
export interface ModifyDBClusterGroupCommandOutput extends ModifyDBClusterGroupResult, __MetadataBearer {}

/**
 * <p>Modifies the settings of a DB cluster group.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, ModifyDBClusterGroupCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, ModifyDBClusterGroupCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // ModifyDBClusterGroupMessage
 *   DBClusterGroupIdentifier: "STRING_VALUE", // required
 *   PreferredMaintenanceWindow: "STRING_VALUE",
 *   PreferredBackupWindow: "STRING_VALUE",
 *   BackupRetentionPeriod: Number("int"),
 *   CopyTagsToSnapshot: true || false,
 *   DeletionProtection: true || false,
 *   EnableRouting: true || false,
 *   RoutingEndpointConfiguration: { // RoutingEndpointConfiguration
 *     VpcSubnetIds: [ // SubnetIdentifierList
 *       "STRING_VALUE",
 *     ],
 *     VpcSecurityGroupIds: [ // VpcSecurityGroupIdList
 *       "STRING_VALUE",
 *     ],
 *     NetworkType: "IPV4" || "IPV6" || "DUAL",
 *     Parameters: { // RoutingEndpointConfigurationParameterMap
 *       "<keys>": "STRING_VALUE",
 *     },
 *   },
 *   EngineVersion: "STRING_VALUE",
 *   ApplyImmediately: true || false,
 *   AdminUsername: "STRING_VALUE",
 *   AdminUserPassword: "STRING_VALUE",
 * };
 * const command = new ModifyDBClusterGroupCommand(input);
 * const response = await client.send(command);
 * // { // ModifyDBClusterGroupResult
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
 * @param ModifyDBClusterGroupCommandInput - {@link ModifyDBClusterGroupCommandInput}
 * @returns {@link ModifyDBClusterGroupCommandOutput}
 * @see {@link ModifyDBClusterGroupCommandInput} for command's `input` shape.
 * @see {@link ModifyDBClusterGroupCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DBClusterGroupAlreadyExistsFault} (client fault)
 *  <p>The specified DB cluster group identifier is already in use in your Amazon Web Services account in the current Amazon Web Services Region. Specify a different identifier.</p>
 *
 * @throws {@link DBClusterGroupNotFoundFault} (client fault)
 *  <p>The specified DB cluster group wasn't found. Verify that the DB cluster group identifier is correct.</p>
 *
 * @throws {@link InsufficientAvailableIPsInSubnetFault} (client fault)
 *  <p>The requested operation can't be performed because there aren't enough available IP addresses in the proxy's subnets. Add more CIDR blocks to the VPC or remove IP address that aren't required from the subnets.</p>
 *
 * @throws {@link InvalidDBClusterGroupStateFault} (client fault)
 *  <p>The DB cluster group isn't in a valid state.</p>
 *
 * @throws {@link InvalidSubnet} (client fault)
 *  <p>The requested subnet is invalid, or multiple subnets were requested that are not all in a common VPC.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To change the backup settings of a DB cluster group
 * ```javascript
 * // The following example changes the backup retention period and the preferred backup window of a DB cluster group.
 * const input = {
 *   BackupRetentionPeriod: 14,
 *   DBClusterGroupIdentifier: "mydbclustergroup",
 *   PreferredBackupWindow: "04:00-04:30"
 * };
 * const command = new ModifyDBClusterGroupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DBClusterGroup: {
 *     BackupRetentionPeriod: 14,
 *     CopyTagsToSnapshot: false,
 *     DBClusterGroupArn: "arn:aws:rds:aa-example-1:111122223333:cluster-group:clustergroup-0123456789abcdef0123456789abcdef",
 *     DBClusterGroupCreateTime: "2026-11-30T18:11:06.854Z",
 *     DBClusterGroupIdentifier: "mydbclustergroup",
 *     DBClusterGroupMembers: [
 *       {
 *         DBClusterArn: "arn:aws:rds:aa-example-1:111122223333:cluster:mydbcluster1"
 *       },
 *       {
 *         DBClusterArn: "arn:aws:rds:aa-example-1:111122223333:cluster:mydbcluster2"
 *       }
 *     ],
 *     DBClusterGroupResourceId: "clustergroup-0123456789abcdef0123456789abcdef",
 *     DeletionProtection: false,
 *     EarliestRestorableTime: "2026-11-30T18:19:40.926Z",
 *     Engine: "aurora-mysql",
 *     LatestRestorableTime: "2026-12-01T09:05:12.000Z",
 *     PreferredBackupWindow: "04:00-04:30",
 *     PreferredMaintenanceWindow: "Sun:05:00-Sun:05:30",
 *     RoutingEnabled: false,
 *     Status: "available",
 *     TagList:     []
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ModifyDBClusterGroupCommand extends command<ModifyDBClusterGroupCommandInput, ModifyDBClusterGroupCommandOutput>(
  _ep0,
  _mw0,
  "ModifyDBClusterGroup",
  ModifyDBClusterGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ModifyDBClusterGroupMessage;
      output: ModifyDBClusterGroupResult;
    };
    sdk: {
      input: ModifyDBClusterGroupCommandInput;
      output: ModifyDBClusterGroupCommandOutput;
    };
  };
}
