// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeDBClusterGroupsMessage, DescribeDBClusterGroupsResponse } from "../models/models_0";
import { DescribeDBClusterGroups$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeDBClusterGroupsCommand}.
 */
export interface DescribeDBClusterGroupsCommandInput extends DescribeDBClusterGroupsMessage {}
/**
 * @public
 *
 * The output of {@link DescribeDBClusterGroupsCommand}.
 */
export interface DescribeDBClusterGroupsCommandOutput extends DescribeDBClusterGroupsResponse, __MetadataBearer {}

/**
 * <p>Returns information about DB cluster groups.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, DescribeDBClusterGroupsCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, DescribeDBClusterGroupsCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // DescribeDBClusterGroupsMessage
 *   DBClusterGroupIdentifier: "STRING_VALUE",
 *   Filters: [ // FilterList
 *     { // Filter
 *       Name: "STRING_VALUE", // required
 *       Values: [ // FilterValueList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 *   MaxRecords: Number("int"),
 *   Marker: "STRING_VALUE",
 * };
 * const command = new DescribeDBClusterGroupsCommand(input);
 * const response = await client.send(command);
 * // { // DescribeDBClusterGroupsResponse
 * //   DBClusterGroups: [ // DBClusterGroupList
 * //     { // DBClusterGroup
 * //       DBClusterGroupIdentifier: "STRING_VALUE",
 * //       DBClusterGroupResourceId: "STRING_VALUE",
 * //       DBClusterGroupArn: "STRING_VALUE",
 * //       Status: "creating" || "available" || "deleting" || "modifying" || "incompatible-restore" || "upgrading",
 * //       Engine: "STRING_VALUE",
 * //       MinEngineVersion: "STRING_VALUE",
 * //       MaxEngineVersion: "STRING_VALUE",
 * //       PendingModifiedValues: { // DBClusterGroupPendingModifiedValues
 * //         EngineVersion: "STRING_VALUE",
 * //       },
 * //       PreferredMaintenanceWindow: "STRING_VALUE",
 * //       CopyTagsToSnapshot: true || false,
 * //       PreferredBackupWindow: "STRING_VALUE",
 * //       BackupRetentionPeriod: Number("int"),
 * //       EarliestRestorableTime: new Date("TIMESTAMP"),
 * //       LatestRestorableTime: new Date("TIMESTAMP"),
 * //       DBClusterGroupCreateTime: new Date("TIMESTAMP"),
 * //       DeletionProtection: true || false,
 * //       RoutingEnabled: true || false,
 * //       RoutingEndpointConfigurationInfo: { // RoutingEndpointConfigurationInfo
 * //         VpcSubnetIds: [ // SubnetIdentifierList
 * //           "STRING_VALUE",
 * //         ],
 * //         VpcSecurityGroupIds: [ // VpcSecurityGroupIdList
 * //           "STRING_VALUE",
 * //         ],
 * //         NetworkType: "IPV4" || "IPV6" || "DUAL",
 * //         Status: "available" || "modifying" || "incompatible-network" || "insufficient-resource-limits" || "creating" || "deleting",
 * //         Endpoint: "STRING_VALUE",
 * //         ReaderEndpoint: "STRING_VALUE",
 * //         Port: Number("int"),
 * //         VpcId: "STRING_VALUE",
 * //         Parameters: { // RoutingEndpointConfigurationParameterMap
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //       },
 * //       TagList: [ // TagList
 * //         { // Tag
 * //           Key: "STRING_VALUE",
 * //           Value: "STRING_VALUE",
 * //         },
 * //       ],
 * //       DBClusterGroupMembers: [ // DBClusterGroupMemberList
 * //         { // DBClusterGroupMember
 * //           DBClusterArn: "STRING_VALUE",
 * //         },
 * //       ],
 * //       AdminUsername: "STRING_VALUE",
 * //     },
 * //   ],
 * //   Marker: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeDBClusterGroupsCommandInput - {@link DescribeDBClusterGroupsCommandInput}
 * @returns {@link DescribeDBClusterGroupsCommandOutput}
 * @see {@link DescribeDBClusterGroupsCommandInput} for command's `input` shape.
 * @see {@link DescribeDBClusterGroupsCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DBClusterGroupNotFoundFault} (client fault)
 *  <p>The specified DB cluster group wasn't found. Verify that the DB cluster group identifier is correct.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To describe a DB cluster group
 * ```javascript
 * // The following example retrieves the details of a DB cluster group.
 * const input = {
 *   DBClusterGroupIdentifier: "mydbclustergroup"
 * };
 * const command = new DescribeDBClusterGroupsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DBClusterGroups: [
 *     {
 *       AdminUsername: "admin",
 *       BackupRetentionPeriod: 7,
 *       CopyTagsToSnapshot: false,
 *       DBClusterGroupArn: "arn:aws:rds:aa-example-1:111122223333:cluster-group:clustergroup-0123456789abcdef0123456789abcdef",
 *       DBClusterGroupCreateTime: "2026-11-30T18:11:06.854Z",
 *       DBClusterGroupIdentifier: "mydbclustergroup",
 *       DBClusterGroupMembers: [
 *         {
 *           DBClusterArn: "arn:aws:rds:aa-example-1:111122223333:cluster:mydbcluster1"
 *         },
 *         {
 *           DBClusterArn: "arn:aws:rds:aa-example-1:111122223333:cluster:mydbcluster2"
 *         }
 *       ],
 *       DBClusterGroupResourceId: "clustergroup-0123456789abcdef0123456789abcdef",
 *       DeletionProtection: false,
 *       EarliestRestorableTime: "2026-11-30T18:19:40.926Z",
 *       Engine: "aurora-mysql",
 *       LatestRestorableTime: "2026-12-01T09:05:12.000Z",
 *       PreferredBackupWindow: "03:00-03:30",
 *       PreferredMaintenanceWindow: "Sun:05:00-Sun:05:30",
 *       RoutingEnabled: true,
 *       RoutingEndpointConfigurationInfo: {
 *         Endpoint: "mydbclustergroup.rw-abcdefghijkl.db-cluster-group.aa-example-1.rds.amazonaws.com",
 *         NetworkType: "IPV4",
 *         Parameters: {
 *           autocommit: "1",
 *           enable_cloudwatch_logs_exports: "",
 *           long_query_time: "10",
 *           server_audit_events: "CONNECT,QUERY",
 *           server_audit_excl_users: "",
 *           server_audit_incl_users: "",
 *           sql_mode: "",
 *           time_zone: "+00:00",
 *           transaction_isolation: "REPEATABLE-READ"
 *         },
 *         Port: 3306,
 *         ReaderEndpoint: "mydbclustergroup.ro-abcdefghijkl.db-cluster-group.aa-example-1.rds.amazonaws.com",
 *         Status: "available",
 *         VpcId: "vpc-0123456789abcdef0",
 *         VpcSecurityGroupIds: [
 *           "sg-0123456789abcdef0"
 *         ],
 *         VpcSubnetIds: [
 *           "subnet-0123456789abcdef0",
 *           "subnet-0123456789abcdef1",
 *           "subnet-0123456789abcdef2"
 *         ]
 *       },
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
export class DescribeDBClusterGroupsCommand extends command<DescribeDBClusterGroupsCommandInput, DescribeDBClusterGroupsCommandOutput>(
  _ep0,
  _mw0,
  "DescribeDBClusterGroups",
  DescribeDBClusterGroups$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeDBClusterGroupsMessage;
      output: DescribeDBClusterGroupsResponse;
    };
    sdk: {
      input: DescribeDBClusterGroupsCommandInput;
      output: DescribeDBClusterGroupsCommandOutput;
    };
  };
}
