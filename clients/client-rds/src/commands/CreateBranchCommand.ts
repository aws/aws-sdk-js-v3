// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateBranchMessage, CreateBranchResult } from "../models/models_0";
import { CreateBranch$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateBranchCommand}.
 */
export interface CreateBranchCommandInput extends CreateBranchMessage {}
/**
 * @public
 *
 * The output of {@link CreateBranchCommand}.
 */
export interface CreateBranchCommandOutput extends CreateBranchResult, __MetadataBearer {}

/**
 * Creates a branch of an Amazon Aurora PostgreSQL DB cluster, called the root DB cluster of the branch. Amazon Relational Database
 * Service (Amazon RDS) creates the branch as an isolated, writable copy of the DB cluster with its own endpoint, for development and
 * testing.
 *
 * Every branch has a time to live (TTL). When the TTL ends, Amazon RDS deletes the branch.
 *
 * A DB cluster can have up to 50 branches, or up to 10 branches for a free plan account. Branches that are being deleted count toward
 * this quota. For the quota on branches per account, see [Quotas for Amazon
 * Aurora](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_Limits.html) in the *Amazon Aurora User Guide*.
 *
 * CreateBranch returns the branch with the status `creating`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, CreateBranchCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, CreateBranchCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // CreateBranchMessage
 *   BranchName: "STRING_VALUE", // required
 *   ScalingConfiguration: { // BranchScalingConfiguration
 *     MaxCapacity: Number("double"),
 *     SecondsUntilAutoPause: Number("int"),
 *   },
 *   SourceBranchName: "STRING_VALUE",
 *   SourceDBClusterIdentifier: "STRING_VALUE", // required
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 *   TtlSeconds: Number("long"),
 * };
 * const command = new CreateBranchCommand(input);
 * const response = await client.send(command);
 * // { // CreateBranchResult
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
 * @param CreateBranchCommandInput - {@link CreateBranchCommandInput}
 * @returns {@link CreateBranchCommandOutput}
 * @see {@link CreateBranchCommandInput} for command's `input` shape.
 * @see {@link CreateBranchCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link BranchAlreadyExistsFault} (client fault)
 *
 * The DB cluster already has a branch with the specified name.
 *
 * @throws {@link BranchNotFoundFault} (client fault)
 *
 * The specified branch doesn't exist.
 *
 * @throws {@link BranchQuotaExceededFault} (client fault)
 *
 * You can't create the branch because the quota for branches of the DB cluster, or for branches of the account, has been reached.
 *
 * @throws {@link DBClusterNotFoundFault} (client fault)
 *
 * `DBClusterIdentifier` doesn't refer to an existing DB cluster.
 *
 * @throws {@link InsufficientCapacityFault} (client fault)
 *
 * There isn't enough capacity to create the branch. Try again later.
 *
 * @throws {@link InvalidBranchSourceFault} (client fault)
 *
 * You can't create a branch from the specified source because its configuration doesn't support branches.
 *
 * @throws {@link InvalidBranchStateFault} (client fault)
 *
 * The branch isn't in a valid state for the operation.
 *
 * @throws {@link InvalidDBClusterStateFault} (client fault)
 *
 * The requested operation can't be performed while the cluster is in this state.
 *
 * @throws {@link InvalidVPCNetworkStateFault} (client fault)
 *
 * The DB subnet group doesn't cover all Availability Zones after it's created because of users' change.
 *
 * @throws {@link RDSServiceException}
 *
 * Base exception class for all service exceptions from RDS service.
 *
 * @example Example&ndash;To create a branch of a DB cluster
 * ```javascript
 * // The following AWS CLI example creates a branch named my-branch of the Aurora PostgreSQL DB cluster my-cluster. Amazon RDS deletes the branch after 24 hours (86400 seconds).
 * const input = {
 *   BranchName: "my-branch",
 *   SourceDBClusterIdentifier: "my-cluster",
 *   Tags: [
 *     {
 *       Key: "team",
 *       Value: "dev"
 *     }
 *   ],
 *   TtlSeconds: 86400
 * };
 * const command = new CreateBranchCommand(input);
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
 *     Status: "creating",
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
export class CreateBranchCommand extends command<CreateBranchCommandInput, CreateBranchCommandOutput>(
  _ep0,
  _mw0,
  "CreateBranch",
  CreateBranch$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateBranchMessage;
      output: CreateBranchResult;
    };
    sdk: {
      input: CreateBranchCommandInput;
      output: CreateBranchCommandOutput;
    };
  };
}
