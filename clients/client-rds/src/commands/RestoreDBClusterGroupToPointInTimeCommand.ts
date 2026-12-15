// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  RestoreDBClusterGroupToPointInTimeMessage,
  RestoreDBClusterGroupToPointInTimeResult,
} from "../models/models_1";
import { RestoreDBClusterGroupToPointInTime$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RestoreDBClusterGroupToPointInTimeCommand}.
 */
export interface RestoreDBClusterGroupToPointInTimeCommandInput extends RestoreDBClusterGroupToPointInTimeMessage {}
/**
 * @public
 *
 * The output of {@link RestoreDBClusterGroupToPointInTimeCommand}.
 */
export interface RestoreDBClusterGroupToPointInTimeCommandOutput extends RestoreDBClusterGroupToPointInTimeResult, __MetadataBearer {}

/**
 * <p>Restores a DB cluster group to a specified point in time. Amazon RDS creates a new DB cluster group and a new DB cluster for each DB cluster that was a member of the source DB cluster group at that time. The source DB cluster group is not affected. The restored DB clusters have no DB instances. Add DB instances to them with <code>CreateDBInstance</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, RestoreDBClusterGroupToPointInTimeCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, RestoreDBClusterGroupToPointInTimeCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // RestoreDBClusterGroupToPointInTimeMessage
 *   DBClusterGroupIdentifier: "STRING_VALUE", // required
 *   MemberClusterProvisioningConfiguration: { // MemberClusterProvisioningConfiguration
 *     CopyTagsToSnapshot: true || false,
 *     DBSubnetGroupName: "STRING_VALUE",
 *     DeletionProtection: true || false,
 *     EngineLifecycleSupport: "STRING_VALUE",
 *     KmsKeyId: "STRING_VALUE",
 *     Tags: [ // TagList
 *       { // Tag
 *         Key: "STRING_VALUE",
 *         Value: "STRING_VALUE",
 *       },
 *     ],
 *     TagSpecifications: [ // TagSpecificationList
 *       { // TagSpecification
 *         ResourceType: "STRING_VALUE",
 *         Tags: [
 *           {
 *             Key: "STRING_VALUE",
 *             Value: "STRING_VALUE",
 *           },
 *         ],
 *       },
 *     ],
 *   },
 *   MemberClusterOverrides: [ // MemberClusterOverrideList
 *     { // MemberClusterOverride
 *       SourceDBClusterResourceId: "STRING_VALUE", // required
 *       DBClusterIdentifier: "STRING_VALUE",
 *       ProvisioningConfiguration: {
 *         CopyTagsToSnapshot: true || false,
 *         DBSubnetGroupName: "STRING_VALUE",
 *         DeletionProtection: true || false,
 *         EngineLifecycleSupport: "STRING_VALUE",
 *         KmsKeyId: "STRING_VALUE",
 *         Tags: [
 *           {
 *             Key: "STRING_VALUE",
 *             Value: "STRING_VALUE",
 *           },
 *         ],
 *         TagSpecifications: [
 *           {
 *             ResourceType: "STRING_VALUE",
 *             Tags: "<TagList>",
 *           },
 *         ],
 *       },
 *     },
 *   ],
 *   PreferredMaintenanceWindow: "STRING_VALUE",
 *   CopyTagsToSnapshot: true || false,
 *   PreferredBackupWindow: "STRING_VALUE",
 *   BackupRetentionPeriod: Number("int"),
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
 *   Tags: "<TagList>",
 *   TagSpecifications: "<TagSpecificationList>",
 *   AdminUsername: "STRING_VALUE",
 *   AdminUserPassword: "STRING_VALUE",
 *   SourceDBClusterGroupIdentifier: "STRING_VALUE",
 *   SourceDBClusterGroupResourceId: "STRING_VALUE",
 *   RestoreToTime: new Date("TIMESTAMP"),
 *   UseLatestRestorableTime: true || false,
 * };
 * const command = new RestoreDBClusterGroupToPointInTimeCommand(input);
 * const response = await client.send(command);
 * // { // RestoreDBClusterGroupToPointInTimeResult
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
 * @param RestoreDBClusterGroupToPointInTimeCommandInput - {@link RestoreDBClusterGroupToPointInTimeCommandInput}
 * @returns {@link RestoreDBClusterGroupToPointInTimeCommandOutput}
 * @see {@link RestoreDBClusterGroupToPointInTimeCommandInput} for command's `input` shape.
 * @see {@link RestoreDBClusterGroupToPointInTimeCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DBClusterAlreadyExistsFault} (client fault)
 *  <p>The user already has a DB cluster with the given identifier.</p>
 *
 * @throws {@link DBClusterGroupAlreadyExistsFault} (client fault)
 *  <p>The specified DB cluster group identifier is already in use in your Amazon Web Services account in the current Amazon Web Services Region. Specify a different identifier.</p>
 *
 * @throws {@link DBClusterGroupAutomatedBackupNotFoundFault} (client fault)
 *  <p>The specified automated backup of the DB cluster group wasn't found. Verify that the DB cluster group identifier or resource ID is correct.</p>
 *
 * @throws {@link DBClusterGroupNotFoundFault} (client fault)
 *  <p>The specified DB cluster group wasn't found. Verify that the DB cluster group identifier is correct.</p>
 *
 * @throws {@link DBClusterGroupQuotaExceededFault} (client fault)
 *  <p>The request would result in you exceeding the allowed number of DB cluster groups. Delete DB cluster groups that you no longer need, or request a quota increase.</p>
 *
 * @throws {@link DBClusterQuotaExceededFault} (client fault)
 *  <p>The user attempted to create a new DB cluster and the user has already reached the maximum allowed DB cluster quota.</p>
 *
 * @throws {@link DBSubnetGroupNotFoundFault} (client fault)
 *  <p> <code>DBSubnetGroupName</code> doesn't refer to an existing DB subnet group.</p>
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
 * @throws {@link InvalidVPCNetworkStateFault} (client fault)
 *  <p>The DB subnet group doesn't cover all Availability Zones after it's created because of users' change.</p>
 *
 * @throws {@link KMSKeyNotAccessibleFault} (client fault)
 *  <p>An error occurred accessing an Amazon Web Services KMS key.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To restore a DB cluster group to a point in time
 * ```javascript
 * // The following example restores a new DB cluster group from the automated backups of a source DB cluster group, to the latest restorable time.
 * const input = {
 *   DBClusterGroupIdentifier: "mydbclustergroup-pitr",
 *   SourceDBClusterGroupIdentifier: "mydbclustergroup",
 *   UseLatestRestorableTime: true
 * };
 * const command = new RestoreDBClusterGroupToPointInTimeCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DBClusterGroup: {
 *     BackupRetentionPeriod: 7,
 *     CopyTagsToSnapshot: false,
 *     DBClusterGroupArn: "arn:aws:rds:aa-example-1:111122223333:cluster-group:clustergroup-0123456789abcdef0123456789abcdef",
 *     DBClusterGroupCreateTime: "2026-11-30T18:11:06.854Z",
 *     DBClusterGroupIdentifier: "mydbclustergroup-pitr",
 *     DBClusterGroupMembers:     [],
 *     DBClusterGroupResourceId: "clustergroup-0123456789abcdef0123456789abcdef",
 *     DeletionProtection: false,
 *     Engine: "aurora-mysql",
 *     PreferredBackupWindow: "03:00-03:30",
 *     PreferredMaintenanceWindow: "Sun:05:00-Sun:05:30",
 *     RoutingEnabled: false,
 *     Status: "creating",
 *     TagList:     []
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class RestoreDBClusterGroupToPointInTimeCommand extends command<RestoreDBClusterGroupToPointInTimeCommandInput, RestoreDBClusterGroupToPointInTimeCommandOutput>(
  _ep0,
  _mw0,
  "RestoreDBClusterGroupToPointInTime",
  RestoreDBClusterGroupToPointInTime$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RestoreDBClusterGroupToPointInTimeMessage;
      output: RestoreDBClusterGroupToPointInTimeResult;
    };
    sdk: {
      input: RestoreDBClusterGroupToPointInTimeCommandInput;
      output: RestoreDBClusterGroupToPointInTimeCommandOutput;
    };
  };
}
