// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateFleetInput, UpdateFleetOutput } from "../models/models_0";
import { UpdateFleet$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateFleetCommand}.
 */
export interface UpdateFleetCommandInput extends UpdateFleetInput {}
/**
 * @public
 *
 * The output of {@link UpdateFleetCommand}.
 */
export interface UpdateFleetCommandOutput extends UpdateFleetOutput, __MetadataBearer {}

/**
 * Updates a compute fleet.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CodeBuildClient, UpdateFleetCommand } from "@aws-sdk/client-codebuild"; // ES Modules import
 * // const { CodeBuildClient, UpdateFleetCommand } = require("@aws-sdk/client-codebuild"); // CommonJS import
 * // import type { CodeBuildClientConfig } from "@aws-sdk/client-codebuild";
 * const config = {}; // type is CodeBuildClientConfig
 * const client = new CodeBuildClient(config);
 * const input = { // UpdateFleetInput
 *   arn: "STRING_VALUE", // required
 *   baseCapacity: Number("int"),
 *   environmentType: "WINDOWS_CONTAINER" || "LINUX_CONTAINER" || "LINUX_GPU_CONTAINER" || "ARM_CONTAINER" || "WINDOWS_SERVER_2019_CONTAINER" || "WINDOWS_SERVER_2022_CONTAINER" || "LINUX_LAMBDA_CONTAINER" || "ARM_LAMBDA_CONTAINER" || "LINUX_EC2" || "ARM_EC2" || "WINDOWS_EC2" || "MAC_ARM" || "ARM_LAMBDA_MICROVM",
 *   computeType: "BUILD_GENERAL1_SMALL" || "BUILD_GENERAL1_MEDIUM" || "BUILD_GENERAL1_LARGE" || "BUILD_GENERAL1_XLARGE" || "BUILD_GENERAL1_2XLARGE" || "BUILD_LAMBDA_1GB" || "BUILD_LAMBDA_2GB" || "BUILD_LAMBDA_4GB" || "BUILD_LAMBDA_8GB" || "BUILD_LAMBDA_10GB" || "ATTRIBUTE_BASED_COMPUTE" || "CUSTOM_INSTANCE_TYPE" || "BUILD_MICROVM_BASE_512MB" || "BUILD_MICROVM_BASE_1GB" || "BUILD_MICROVM_BASE_2GB" || "BUILD_MICROVM_BASE_4GB" || "BUILD_MICROVM_BASE_8GB",
 *   computeConfiguration: { // ComputeConfiguration
 *     vCpu: Number("long"),
 *     memory: Number("long"),
 *     disk: Number("long"),
 *     machineType: "GENERAL" || "NVME",
 *     instanceType: "STRING_VALUE",
 *   },
 *   scalingConfiguration: { // ScalingConfigurationInput
 *     scalingType: "TARGET_TRACKING_SCALING",
 *     targetTrackingScalingConfigs: [ // TargetTrackingScalingConfigurations
 *       { // TargetTrackingScalingConfiguration
 *         metricType: "FLEET_UTILIZATION_RATE",
 *         targetValue: Number("double"),
 *       },
 *     ],
 *     maxCapacity: Number("int"),
 *   },
 *   overflowBehavior: "QUEUE" || "ON_DEMAND",
 *   vpcConfig: { // VpcConfig
 *     vpcId: "STRING_VALUE",
 *     subnets: [ // Subnets
 *       "STRING_VALUE",
 *     ],
 *     securityGroupIds: [ // SecurityGroupIds
 *       "STRING_VALUE",
 *     ],
 *   },
 *   proxyConfiguration: { // ProxyConfiguration
 *     defaultBehavior: "ALLOW_ALL" || "DENY_ALL",
 *     orderedProxyRules: [ // FleetProxyRules
 *       { // FleetProxyRule
 *         type: "DOMAIN" || "IP", // required
 *         effect: "ALLOW" || "DENY", // required
 *         entities: [ // FleetProxyRuleEntities // required
 *           "STRING_VALUE",
 *         ],
 *       },
 *     ],
 *   },
 *   imageId: "STRING_VALUE",
 *   fleetServiceRole: "STRING_VALUE",
 *   tags: [ // TagList
 *     { // Tag
 *       key: "STRING_VALUE",
 *       value: "STRING_VALUE",
 *     },
 *   ],
 * };
 * const command = new UpdateFleetCommand(input);
 * const response = await client.send(command);
 * // { // UpdateFleetOutput
 * //   fleet: { // Fleet
 * //     arn: "STRING_VALUE",
 * //     name: "STRING_VALUE",
 * //     id: "STRING_VALUE",
 * //     created: new Date("TIMESTAMP"),
 * //     lastModified: new Date("TIMESTAMP"),
 * //     status: { // FleetStatus
 * //       statusCode: "CREATING" || "UPDATING" || "ROTATING" || "PENDING_DELETION" || "DELETING" || "CREATE_FAILED" || "UPDATE_ROLLBACK_FAILED" || "ACTIVE",
 * //       context: "CREATE_FAILED" || "UPDATE_FAILED" || "ACTION_REQUIRED" || "PENDING_DELETION" || "INSUFFICIENT_CAPACITY",
 * //       message: "STRING_VALUE",
 * //     },
 * //     baseCapacity: Number("int"),
 * //     environmentType: "WINDOWS_CONTAINER" || "LINUX_CONTAINER" || "LINUX_GPU_CONTAINER" || "ARM_CONTAINER" || "WINDOWS_SERVER_2019_CONTAINER" || "WINDOWS_SERVER_2022_CONTAINER" || "LINUX_LAMBDA_CONTAINER" || "ARM_LAMBDA_CONTAINER" || "LINUX_EC2" || "ARM_EC2" || "WINDOWS_EC2" || "MAC_ARM" || "ARM_LAMBDA_MICROVM",
 * //     computeType: "BUILD_GENERAL1_SMALL" || "BUILD_GENERAL1_MEDIUM" || "BUILD_GENERAL1_LARGE" || "BUILD_GENERAL1_XLARGE" || "BUILD_GENERAL1_2XLARGE" || "BUILD_LAMBDA_1GB" || "BUILD_LAMBDA_2GB" || "BUILD_LAMBDA_4GB" || "BUILD_LAMBDA_8GB" || "BUILD_LAMBDA_10GB" || "ATTRIBUTE_BASED_COMPUTE" || "CUSTOM_INSTANCE_TYPE" || "BUILD_MICROVM_BASE_512MB" || "BUILD_MICROVM_BASE_1GB" || "BUILD_MICROVM_BASE_2GB" || "BUILD_MICROVM_BASE_4GB" || "BUILD_MICROVM_BASE_8GB",
 * //     computeConfiguration: { // ComputeConfiguration
 * //       vCpu: Number("long"),
 * //       memory: Number("long"),
 * //       disk: Number("long"),
 * //       machineType: "GENERAL" || "NVME",
 * //       instanceType: "STRING_VALUE",
 * //     },
 * //     scalingConfiguration: { // ScalingConfigurationOutput
 * //       scalingType: "TARGET_TRACKING_SCALING",
 * //       targetTrackingScalingConfigs: [ // TargetTrackingScalingConfigurations
 * //         { // TargetTrackingScalingConfiguration
 * //           metricType: "FLEET_UTILIZATION_RATE",
 * //           targetValue: Number("double"),
 * //         },
 * //       ],
 * //       maxCapacity: Number("int"),
 * //       desiredCapacity: Number("int"),
 * //     },
 * //     overflowBehavior: "QUEUE" || "ON_DEMAND",
 * //     vpcConfig: { // VpcConfig
 * //       vpcId: "STRING_VALUE",
 * //       subnets: [ // Subnets
 * //         "STRING_VALUE",
 * //       ],
 * //       securityGroupIds: [ // SecurityGroupIds
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //     proxyConfiguration: { // ProxyConfiguration
 * //       defaultBehavior: "ALLOW_ALL" || "DENY_ALL",
 * //       orderedProxyRules: [ // FleetProxyRules
 * //         { // FleetProxyRule
 * //           type: "DOMAIN" || "IP", // required
 * //           effect: "ALLOW" || "DENY", // required
 * //           entities: [ // FleetProxyRuleEntities // required
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //       ],
 * //     },
 * //     imageId: "STRING_VALUE",
 * //     fleetServiceRole: "STRING_VALUE",
 * //     tags: [ // TagList
 * //       { // Tag
 * //         key: "STRING_VALUE",
 * //         value: "STRING_VALUE",
 * //       },
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateFleetCommandInput - {@link UpdateFleetCommandInput}
 * @returns {@link UpdateFleetCommandOutput}
 * @see {@link UpdateFleetCommandInput} for command's `input` shape.
 * @see {@link UpdateFleetCommandOutput} for command's `response` shape.
 * @see {@link CodeBuildClientResolvedConfig | config} for CodeBuildClient's `config` shape.
 *
 * @throws {@link AccountLimitExceededException} (client fault)
 *
 * An Amazon Web Services service limit was exceeded for the calling Amazon Web Services account.
 *
 * @throws {@link InvalidInputException} (client fault)
 *
 * The input value that was provided is not valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified Amazon Web Services resource cannot be found.
 *
 * @throws {@link CodeBuildServiceException}
 *
 * Base exception class for all service exceptions from CodeBuild service.
 *
 * @public
 */
export class UpdateFleetCommand extends command<UpdateFleetCommandInput, UpdateFleetCommandOutput>(
  _ep0,
  _mw0,
  "UpdateFleet",
  UpdateFleet$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateFleetInput;
      output: UpdateFleetOutput;
    };
    sdk: {
      input: UpdateFleetCommandInput;
      output: UpdateFleetCommandOutput;
    };
  };
}
