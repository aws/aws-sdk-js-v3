// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  RestoreDBClusterGroupFromSnapshotMessage,
  RestoreDBClusterGroupFromSnapshotResult,
} from "../models/models_1";
import { RestoreDBClusterGroupFromSnapshot$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RestoreDBClusterGroupFromSnapshotCommand}.
 */
export interface RestoreDBClusterGroupFromSnapshotCommandInput extends RestoreDBClusterGroupFromSnapshotMessage {}
/**
 * @public
 *
 * The output of {@link RestoreDBClusterGroupFromSnapshotCommand}.
 */
export interface RestoreDBClusterGroupFromSnapshotCommandOutput extends RestoreDBClusterGroupFromSnapshotResult, __MetadataBearer {}

/**
 * <p>Creates a new DB cluster group from a DB cluster group snapshot. Amazon RDS creates a DB cluster for each member DB cluster in the snapshot. The restored DB clusters have no DB instances. Add DB instances to them with <code>CreateDBInstance</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, RestoreDBClusterGroupFromSnapshotCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, RestoreDBClusterGroupFromSnapshotCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // RestoreDBClusterGroupFromSnapshotMessage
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
 *   DBClusterGroupSnapshotIdentifier: "STRING_VALUE", // required
 * };
 * const command = new RestoreDBClusterGroupFromSnapshotCommand(input);
 * const response = await client.send(command);
 * // { // RestoreDBClusterGroupFromSnapshotResult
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
 * @param RestoreDBClusterGroupFromSnapshotCommandInput - {@link RestoreDBClusterGroupFromSnapshotCommandInput}
 * @returns {@link RestoreDBClusterGroupFromSnapshotCommandOutput}
 * @see {@link RestoreDBClusterGroupFromSnapshotCommandInput} for command's `input` shape.
 * @see {@link RestoreDBClusterGroupFromSnapshotCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DBClusterAlreadyExistsFault} (client fault)
 *  <p>The user already has a DB cluster with the given identifier.</p>
 *
 * @throws {@link DBClusterGroupAlreadyExistsFault} (client fault)
 *  <p>The specified DB cluster group identifier is already in use in your Amazon Web Services account in the current Amazon Web Services Region. Specify a different identifier.</p>
 *
 * @throws {@link DBClusterGroupQuotaExceededFault} (client fault)
 *  <p>The request would result in you exceeding the allowed number of DB cluster groups. Delete DB cluster groups that you no longer need, or request a quota increase.</p>
 *
 * @throws {@link DBClusterGroupSnapshotNotFoundFault} (client fault)
 *  <p>The specified DB cluster group snapshot wasn't found. Verify that the DB cluster group snapshot identifier is correct.</p>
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
 * @throws {@link InvalidDBClusterGroupSnapshotStateFault} (client fault)
 *  <p>The DB cluster group snapshot isn't in a valid state.</p>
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
 * @example To restore a DB cluster group from a snapshot
 * ```javascript
 * // The following example restores a new DB cluster group from a DB cluster group snapshot. Amazon RDS creates one DB cluster for each member DB cluster snapshot.
 * const input = {
 *   DBClusterGroupIdentifier: "mydbclustergroup-restored",
 *   DBClusterGroupSnapshotIdentifier: "mydbclustergroup-snapshot",
 *   MemberClusterProvisioningConfiguration: {
 *     DBSubnetGroupName: "mydbsubnetgroup",
 *     DeletionProtection: true
 *   }
 * };
 * const command = new RestoreDBClusterGroupFromSnapshotCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DBClusterGroup: {
 *     BackupRetentionPeriod: 7,
 *     CopyTagsToSnapshot: false,
 *     DBClusterGroupArn: "arn:aws:rds:aa-example-1:111122223333:cluster-group:clustergroup-0123456789abcdef0123456789abcdef",
 *     DBClusterGroupCreateTime: "2026-11-30T18:11:06.854Z",
 *     DBClusterGroupIdentifier: "mydbclustergroup-restored",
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
export class RestoreDBClusterGroupFromSnapshotCommand extends command<RestoreDBClusterGroupFromSnapshotCommandInput, RestoreDBClusterGroupFromSnapshotCommandOutput>(
  _ep0,
  _mw0,
  "RestoreDBClusterGroupFromSnapshot",
  RestoreDBClusterGroupFromSnapshot$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RestoreDBClusterGroupFromSnapshotMessage;
      output: RestoreDBClusterGroupFromSnapshotResult;
    };
    sdk: {
      input: RestoreDBClusterGroupFromSnapshotCommandInput;
      output: RestoreDBClusterGroupFromSnapshotCommandOutput;
    };
  };
}
