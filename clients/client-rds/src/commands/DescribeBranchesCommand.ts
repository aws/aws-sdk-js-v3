// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeBranchesMessage, DescribeBranchesResponse } from "../models/models_0";
import { DescribeBranches$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeBranchesCommand}.
 */
export interface DescribeBranchesCommandInput extends DescribeBranchesMessage {}
/**
 * @public
 *
 * The output of {@link DescribeBranchesCommand}.
 */
export interface DescribeBranchesCommandOutput extends DescribeBranchesResponse, __MetadataBearer {}

/**
 * <p>Describes branches. You can describe one branch, the branches of a DB cluster, or all of your branches in the Amazon Web Services Region.</p> <p>Results are paginated. If more results are available, the response includes a <code>Marker</code>. To get the next page, call <code>DescribeBranches</code> again with that <code>Marker</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, DescribeBranchesCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, DescribeBranchesCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // DescribeBranchesMessage
 *   BranchName: "STRING_VALUE",
 *   DBClusterIdentifier: "STRING_VALUE",
 *   Filters: [ // FilterList
 *     { // Filter
 *       Name: "STRING_VALUE", // required
 *       Values: [ // FilterValueList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 *   Marker: "STRING_VALUE",
 *   MaxRecords: Number("int"),
 * };
 * const command = new DescribeBranchesCommand(input);
 * const response = await client.send(command);
 * // { // DescribeBranchesResponse
 * //   Branches: [ // BranchList
 * //     { // Branch
 * //       BranchArn: "STRING_VALUE",
 * //       BranchCreateTime: new Date("TIMESTAMP"),
 * //       BranchExpiryTime: new Date("TIMESTAMP"),
 * //       BranchName: "STRING_VALUE",
 * //       BranchResourceId: "STRING_VALUE",
 * //       DBClusterParameterGroup: "STRING_VALUE",
 * //       DBSubnetGroup: "STRING_VALUE",
 * //       Endpoint: "STRING_VALUE",
 * //       Engine: "STRING_VALUE",
 * //       EngineVersion: "STRING_VALUE",
 * //       HttpEndpointEnabled: true || false,
 * //       IAMDatabaseAuthenticationEnabled: true || false,
 * //       InternetAccessGatewayEnabled: true || false,
 * //       Port: Number("int"),
 * //       RootArn: "STRING_VALUE",
 * //       ScalingConfiguration: { // BranchScalingConfiguration
 * //         MaxCapacity: Number("double"),
 * //         SecondsUntilAutoPause: Number("int"),
 * //       },
 * //       SourceArn: "STRING_VALUE",
 * //       Status: "creating" || "available" || "deleting" || "failed" || "insufficient-capacity" || "incompatible-network",
 * //       TagList: [ // TagList
 * //         { // Tag
 * //           Key: "STRING_VALUE",
 * //           Value: "STRING_VALUE",
 * //         },
 * //       ],
 * //       TtlSeconds: Number("long"),
 * //       VpcSecurityGroups: [ // VpcSecurityGroupMembershipList
 * //         { // VpcSecurityGroupMembership
 * //           VpcSecurityGroupId: "STRING_VALUE",
 * //           Status: "STRING_VALUE",
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   Marker: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeBranchesCommandInput - {@link DescribeBranchesCommandInput}
 * @returns {@link DescribeBranchesCommandOutput}
 * @see {@link DescribeBranchesCommandInput} for command's `input` shape.
 * @see {@link DescribeBranchesCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link BranchNotFoundFault} (client fault)
 *  <p>The specified branch doesn't exist.</p>
 *
 * @throws {@link DBClusterNotFoundFault} (client fault)
 *  <p> <code>DBClusterIdentifier</code> doesn't refer to an existing DB cluster.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example Example&ndash;To describe a branch of a DB cluster
 * ```javascript
 * // The following AWS CLI example describes the branch my-branch of the DB cluster my-cluster.
 * const input = {
 *   BranchName: "my-branch",
 *   DBClusterIdentifier: "my-cluster"
 * };
 * const command = new DescribeBranchesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Branches: [
 *     {
 *       BranchArn: "arn:aws:rds:aa-example-1:111122223333:branch:br-0a1b2c3d4eEXAMPLE",
 *       BranchCreateTime: "2026-12-02T17:20:20.629Z",
 *       BranchExpiryTime: "2026-12-03T17:20:20.629Z",
 *       BranchName: "my-branch",
 *       BranchResourceId: "br-0a1b2c3d4eEXAMPLE",
 *       DBClusterParameterGroup: "default.aurora-postgresql17",
 *       DBSubnetGroup: "default",
 *       Endpoint: "0a1b2c3d4eEXAMPLE.branch.aa-example-1.rds.amazonaws.com",
 *       Engine: "aurora-postgresql",
 *       EngineVersion: "17.9",
 *       IAMDatabaseAuthenticationEnabled: false,
 *       InternetAccessGatewayEnabled: false,
 *       Port: 5432,
 *       RootArn: "arn:aws:rds:aa-example-1:111122223333:cluster:my-cluster",
 *       ScalingConfiguration: {
 *         MaxCapacity: 16.0,
 *         SecondsUntilAutoPause: 300
 *       },
 *       SourceArn: "arn:aws:rds:aa-example-1:111122223333:cluster:my-cluster",
 *       Status: "available",
 *       TagList: [
 *         {
 *           Key: "team",
 *           Value: "dev"
 *         }
 *       ],
 *       TtlSeconds: 86400,
 *       VpcSecurityGroups: [
 *         {
 *           Status: "active",
 *           VpcSecurityGroupId: "sg-0a1b2c3d4eEXAMPLE"
 *         }
 *       ]
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeBranchesCommand extends command<DescribeBranchesCommandInput, DescribeBranchesCommandOutput>(
  _ep0,
  _mw0,
  "DescribeBranches",
  DescribeBranches$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeBranchesMessage;
      output: DescribeBranchesResponse;
    };
    sdk: {
      input: DescribeBranchesCommandInput;
      output: DescribeBranchesCommandOutput;
    };
  };
}
