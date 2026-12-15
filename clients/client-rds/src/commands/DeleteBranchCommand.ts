// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteBranchMessage, DeleteBranchResult } from "../models/models_0";
import { DeleteBranch$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteBranchCommand}.
 */
export interface DeleteBranchCommandInput extends DeleteBranchMessage {}
/**
 * @public
 *
 * The output of {@link DeleteBranchCommand}.
 */
export interface DeleteBranchCommandOutput extends DeleteBranchResult, __MetadataBearer {}

/**
 * <p>Deletes a branch. Amazon RDS sets the status of the branch to <code>deleting</code> and deletes it asynchronously.</p> <p>You can't delete a branch that other branches were created from. Delete those branches first.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, DeleteBranchCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, DeleteBranchCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // DeleteBranchMessage
 *   BranchName: "STRING_VALUE", // required
 *   DBClusterIdentifier: "STRING_VALUE", // required
 * };
 * const command = new DeleteBranchCommand(input);
 * const response = await client.send(command);
 * // { // DeleteBranchResult
 * //   Branch: { // Branch
 * //     BranchArn: "STRING_VALUE",
 * //     BranchCreateTime: new Date("TIMESTAMP"),
 * //     BranchExpiryTime: new Date("TIMESTAMP"),
 * //     BranchName: "STRING_VALUE",
 * //     BranchResourceId: "STRING_VALUE",
 * //     DBClusterParameterGroup: "STRING_VALUE",
 * //     DBSubnetGroup: "STRING_VALUE",
 * //     Endpoint: "STRING_VALUE",
 * //     Engine: "STRING_VALUE",
 * //     EngineVersion: "STRING_VALUE",
 * //     HttpEndpointEnabled: true || false,
 * //     IAMDatabaseAuthenticationEnabled: true || false,
 * //     InternetAccessGatewayEnabled: true || false,
 * //     Port: Number("int"),
 * //     RootArn: "STRING_VALUE",
 * //     ScalingConfiguration: { // BranchScalingConfiguration
 * //       MaxCapacity: Number("double"),
 * //       SecondsUntilAutoPause: Number("int"),
 * //     },
 * //     SourceArn: "STRING_VALUE",
 * //     Status: "creating" || "available" || "deleting" || "failed" || "insufficient-capacity" || "incompatible-network",
 * //     TagList: [ // TagList
 * //       { // Tag
 * //         Key: "STRING_VALUE",
 * //         Value: "STRING_VALUE",
 * //       },
 * //     ],
 * //     TtlSeconds: Number("long"),
 * //     VpcSecurityGroups: [ // VpcSecurityGroupMembershipList
 * //       { // VpcSecurityGroupMembership
 * //         VpcSecurityGroupId: "STRING_VALUE",
 * //         Status: "STRING_VALUE",
 * //       },
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param DeleteBranchCommandInput - {@link DeleteBranchCommandInput}
 * @returns {@link DeleteBranchCommandOutput}
 * @see {@link DeleteBranchCommandInput} for command's `input` shape.
 * @see {@link DeleteBranchCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link BranchNotFoundFault} (client fault)
 *  <p>The specified branch doesn't exist.</p>
 *
 * @throws {@link DBClusterNotFoundFault} (client fault)
 *  <p> <code>DBClusterIdentifier</code> doesn't refer to an existing DB cluster.</p>
 *
 * @throws {@link InvalidBranchStateFault} (client fault)
 *  <p>The branch isn't in a valid state for the operation.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example Example&ndash;To delete a branch of a DB cluster
 * ```javascript
 * // The following AWS CLI example deletes the branch my-branch of the DB cluster my-cluster.
 * const input = {
 *   BranchName: "my-branch",
 *   DBClusterIdentifier: "my-cluster"
 * };
 * const command = new DeleteBranchCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Branch: {
 *     BranchArn: "arn:aws:rds:aa-example-1:111122223333:branch:br-0a1b2c3d4eEXAMPLE",
 *     BranchCreateTime: "2026-12-02T17:20:20.629Z",
 *     BranchExpiryTime: "2026-12-03T17:20:20.629Z",
 *     BranchName: "my-branch",
 *     BranchResourceId: "br-0a1b2c3d4eEXAMPLE",
 *     DBClusterParameterGroup: "default.aurora-postgresql17",
 *     DBSubnetGroup: "default",
 *     Endpoint: "0a1b2c3d4eEXAMPLE.branch.aa-example-1.rds.amazonaws.com",
 *     Engine: "aurora-postgresql",
 *     EngineVersion: "17.9",
 *     IAMDatabaseAuthenticationEnabled: false,
 *     InternetAccessGatewayEnabled: false,
 *     Port: 5432,
 *     RootArn: "arn:aws:rds:aa-example-1:111122223333:cluster:my-cluster",
 *     ScalingConfiguration: {
 *       MaxCapacity: 16.0,
 *       SecondsUntilAutoPause: 300
 *     },
 *     SourceArn: "arn:aws:rds:aa-example-1:111122223333:cluster:my-cluster",
 *     Status: "deleting",
 *     TagList: [
 *       {
 *         Key: "team",
 *         Value: "dev"
 *       }
 *     ],
 *     TtlSeconds: 86400,
 *     VpcSecurityGroups: [
 *       {
 *         Status: "active",
 *         VpcSecurityGroupId: "sg-0a1b2c3d4eEXAMPLE"
 *       }
 *     ]
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteBranchCommand extends command<DeleteBranchCommandInput, DeleteBranchCommandOutput>(
  _ep0,
  _mw0,
  "DeleteBranch",
  DeleteBranch$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteBranchMessage;
      output: DeleteBranchResult;
    };
    sdk: {
      input: DeleteBranchCommandInput;
      output: DeleteBranchCommandOutput;
    };
  };
}
