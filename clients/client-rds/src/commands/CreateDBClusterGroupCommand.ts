// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateDBClusterGroupMessage, CreateDBClusterGroupResult } from "../models/models_0";
import { CreateDBClusterGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateDBClusterGroupCommand}.
 */
export interface CreateDBClusterGroupCommandInput extends CreateDBClusterGroupMessage {}
/**
 * @public
 *
 * The output of {@link CreateDBClusterGroupCommand}.
 */
export interface CreateDBClusterGroupCommandOutput extends CreateDBClusterGroupResult, __MetadataBearer {}

/**
 * <p>Creates a DB cluster group. A DB cluster group is a set of Aurora DB clusters that Amazon RDS backs up, restores, and upgrades together. After you create a DB cluster group, use <code>AddDBClusterToDBClusterGroup</code> to add DB clusters to it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, CreateDBClusterGroupCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, CreateDBClusterGroupCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // CreateDBClusterGroupMessage
 *   DBClusterGroupIdentifier: "STRING_VALUE", // required
 *   Engine: "STRING_VALUE", // required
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
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 *   TagSpecifications: [ // TagSpecificationList
 *     { // TagSpecification
 *       ResourceType: "STRING_VALUE",
 *       Tags: [
 *         {
 *           Key: "STRING_VALUE",
 *           Value: "STRING_VALUE",
 *         },
 *       ],
 *     },
 *   ],
 *   AdminUsername: "STRING_VALUE",
 *   AdminUserPassword: "STRING_VALUE",
 * };
 * const command = new CreateDBClusterGroupCommand(input);
 * const response = await client.send(command);
 * // { // CreateDBClusterGroupResult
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
 * @param CreateDBClusterGroupCommandInput - {@link CreateDBClusterGroupCommandInput}
 * @returns {@link CreateDBClusterGroupCommandOutput}
 * @see {@link CreateDBClusterGroupCommandInput} for command's `input` shape.
 * @see {@link CreateDBClusterGroupCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DBClusterGroupAlreadyExistsFault} (client fault)
 *  <p>The specified DB cluster group identifier is already in use in your Amazon Web Services account in the current Amazon Web Services Region. Specify a different identifier.</p>
 *
 * @throws {@link DBClusterGroupQuotaExceededFault} (client fault)
 *  <p>The request would result in you exceeding the allowed number of DB cluster groups. Delete DB cluster groups that you no longer need, or request a quota increase.</p>
 *
 * @throws {@link InsufficientAvailableIPsInSubnetFault} (client fault)
 *  <p>The requested operation can't be performed because there aren't enough available IP addresses in the proxy's subnets. Add more CIDR blocks to the VPC or remove IP address that aren't required from the subnets.</p>
 *
 * @throws {@link InvalidSubnet} (client fault)
 *  <p>The requested subnet is invalid, or multiple subnets were requested that are not all in a common VPC.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To create a DB cluster group with routing enabled
 * ```javascript
 * // The following example creates an Aurora MySQL DB cluster group with routing enabled. Amazon RDS creates a routing endpoint in the specified subnets that applications connect to instead of connecting to each member DB cluster.
 * const input = {
 *   AdminUserPassword: "choose-a-strong-password",
 *   AdminUsername: "admin",
 *   BackupRetentionPeriod: 7,
 *   DBClusterGroupIdentifier: "mydbclustergroup",
 *   EnableRouting: true,
 *   Engine: "aurora-mysql",
 *   RoutingEndpointConfiguration: {
 *     VpcSecurityGroupIds: [
 *       "sg-0123456789abcdef0"
 *     ],
 *     VpcSubnetIds: [
 *       "subnet-0123456789abcdef0",
 *       "subnet-0123456789abcdef1",
 *       "subnet-0123456789abcdef2"
 *     ]
 *   }
 * };
 * const command = new CreateDBClusterGroupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DBClusterGroup: {
 *     AdminUsername: "admin",
 *     BackupRetentionPeriod: 7,
 *     CopyTagsToSnapshot: false,
 *     DBClusterGroupArn: "arn:aws:rds:aa-example-1:111122223333:cluster-group:clustergroup-0123456789abcdef0123456789abcdef",
 *     DBClusterGroupCreateTime: "2026-11-30T18:11:06.854Z",
 *     DBClusterGroupIdentifier: "mydbclustergroup",
 *     DBClusterGroupMembers:     [],
 *     DBClusterGroupResourceId: "clustergroup-0123456789abcdef0123456789abcdef",
 *     DeletionProtection: false,
 *     Engine: "aurora-mysql",
 *     PreferredBackupWindow: "03:00-03:30",
 *     PreferredMaintenanceWindow: "Sun:05:00-Sun:05:30",
 *     RoutingEnabled: true,
 *     RoutingEndpointConfigurationInfo: {
 *       Endpoint: "mydbclustergroup.rw-abcdefghijkl.db-cluster-group.aa-example-1.rds.amazonaws.com",
 *       NetworkType: "IPV4",
 *       Port: 3306,
 *       ReaderEndpoint: "mydbclustergroup.ro-abcdefghijkl.db-cluster-group.aa-example-1.rds.amazonaws.com",
 *       Status: "creating",
 *       VpcId: "vpc-0123456789abcdef0",
 *       VpcSecurityGroupIds: [
 *         "sg-0123456789abcdef0"
 *       ],
 *       VpcSubnetIds: [
 *         "subnet-0123456789abcdef0",
 *         "subnet-0123456789abcdef1",
 *         "subnet-0123456789abcdef2"
 *       ]
 *     },
 *     Status: "creating",
 *     TagList:     []
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateDBClusterGroupCommand extends command<CreateDBClusterGroupCommandInput, CreateDBClusterGroupCommandOutput>(
  _ep0,
  _mw0,
  "CreateDBClusterGroup",
  CreateDBClusterGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateDBClusterGroupMessage;
      output: CreateDBClusterGroupResult;
    };
    sdk: {
      input: CreateDBClusterGroupCommandInput;
      output: CreateDBClusterGroupCommandOutput;
    };
  };
}
