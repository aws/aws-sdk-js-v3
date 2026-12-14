// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateFleetRequest, CreateFleetResponse } from "../models/models_0";
import { CreateFleet$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateFleetCommand}.
 */
export interface CreateFleetCommandInput extends CreateFleetRequest {}
/**
 * @public
 *
 * The output of {@link CreateFleetCommand}.
 */
export interface CreateFleetCommandOutput extends CreateFleetResponse, __MetadataBearer {}

/**
 * Creates a fleet. Fleets gather information relating to compute, or capacity, for renders within your farms. You can choose to manage your own capacity or opt to have fleets fully managed by Deadline Cloud.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { DeadlineClient, CreateFleetCommand } from "@aws-sdk/client-deadline"; // ES Modules import
 * // const { DeadlineClient, CreateFleetCommand } = require("@aws-sdk/client-deadline"); // CommonJS import
 * // import type { DeadlineClientConfig } from "@aws-sdk/client-deadline";
 * const config = {}; // type is DeadlineClientConfig
 * const client = new DeadlineClient(config);
 * const input = { // CreateFleetRequest
 *   farmId: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 *   displayName: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   roleArn: "STRING_VALUE", // required
 *   minWorkerCount: Number("int"),
 *   maxWorkerCount: Number("int"), // required
 *   configuration: { // FleetConfiguration Union: only one key present
 *     customerManaged: { // CustomerManagedFleetConfiguration
 *       mode: "NO_SCALING" || "EVENT_BASED_AUTO_SCALING", // required
 *       autoScalingConfiguration: { // CustomerManagedAutoScalingConfiguration
 *         standbyWorkerCount: Number("int"),
 *         workerIdleDurationSeconds: Number("int"),
 *         scaleOutWorkersPerMinute: Number("int"),
 *       },
 *       workerCapabilities: { // CustomerManagedWorkerCapabilities
 *         vCpuCount: { // VCpuCountRange
 *           min: Number("int"), // required
 *           max: Number("int"),
 *         },
 *         memoryMiB: { // MemoryMiBRange
 *           min: Number("int"), // required
 *           max: Number("int"),
 *         },
 *         acceleratorTypes: [ // AcceleratorTypes
 *           "gpu",
 *         ],
 *         acceleratorCount: { // AcceleratorCountRange
 *           min: Number("int"), // required
 *           max: Number("int"),
 *         },
 *         acceleratorTotalMemoryMiB: { // AcceleratorTotalMemoryMiBRange
 *           min: Number("int"), // required
 *           max: Number("int"),
 *         },
 *         osFamily: "WINDOWS" || "LINUX" || "MACOS", // required
 *         cpuArchitectureType: "x86_64" || "arm64", // required
 *         customAmounts: [ // CustomFleetAmountCapabilities
 *           { // FleetAmountCapability
 *             name: "STRING_VALUE", // required
 *             min: Number("float"), // required
 *             max: Number("float"),
 *           },
 *         ],
 *         customAttributes: [ // CustomFleetAttributeCapabilities
 *           { // FleetAttributeCapability
 *             name: "STRING_VALUE", // required
 *             values: [ // AttributeCapabilityValuesList // required
 *               "STRING_VALUE",
 *             ],
 *           },
 *         ],
 *       },
 *       storageProfileId: "STRING_VALUE",
 *       tagPropagationMode: "NO_PROPAGATION" || "PROPAGATE_TAGS_TO_WORKERS_AT_LAUNCH",
 *     },
 *     serviceManagedEc2: { // ServiceManagedEc2FleetConfiguration
 *       instanceCapabilities: { // ServiceManagedEc2InstanceCapabilities
 *         vCpuCount: {
 *           min: Number("int"), // required
 *           max: Number("int"),
 *         },
 *         memoryMiB: {
 *           min: Number("int"), // required
 *           max: Number("int"),
 *         },
 *         osFamily: "WINDOWS" || "LINUX", // required
 *         cpuArchitectureType: "x86_64" || "arm64", // required
 *         rootEbsVolume: { // Ec2EbsVolume
 *           sizeGiB: Number("int"),
 *           iops: Number("int"),
 *           throughputMiB: Number("int"),
 *         },
 *         acceleratorCapabilities: { // AcceleratorCapabilities
 *           selections: [ // AcceleratorSelections // required
 *             { // AcceleratorSelection
 *               name: "t4" || "a10g" || "l4" || "l40s" || "rtx-pro-server-6000" || "rtx-pro-4500", // required
 *               runtime: "STRING_VALUE",
 *             },
 *           ],
 *           count: {
 *             min: Number("int"), // required
 *             max: Number("int"),
 *           },
 *         },
 *         allowedInstanceTypes: [ // InstanceTypes
 *           "STRING_VALUE",
 *         ],
 *         excludedInstanceTypes: [
 *           "STRING_VALUE",
 *         ],
 *         customAmounts: [
 *           {
 *             name: "STRING_VALUE", // required
 *             min: Number("float"), // required
 *             max: Number("float"),
 *           },
 *         ],
 *         customAttributes: [
 *           {
 *             name: "STRING_VALUE", // required
 *             values: [ // required
 *               "STRING_VALUE",
 *             ],
 *           },
 *         ],
 *         softwareAddOns: [ // FleetSoftwareAddOns
 *           { // FleetSoftwareAddOn
 *             name: "docker", // required
 *           },
 *         ],
 *       },
 *       instanceMarketOptions: { // ServiceManagedEc2InstanceMarketOptions
 *         type: "on-demand" || "spot" || "wait-and-save", // required
 *       },
 *       vpcConfiguration: { // VpcConfiguration
 *         resourceConfigurationArns: [ // VpcResourceConfigurationArns
 *           "STRING_VALUE",
 *         ],
 *       },
 *       storageProfileId: "STRING_VALUE",
 *       persistentVolumeConfiguration: { // PersistentVolumeConfiguration
 *         sizeGiB: Number("int"),
 *         iops: Number("int"),
 *         throughputMiB: Number("int"),
 *         mountPath: "STRING_VALUE", // required
 *         lastUsedTtlHours: Number("int"),
 *       },
 *       autoScalingConfiguration: { // ServiceManagedEc2AutoScalingConfiguration
 *         standbyWorkerCount: Number("int"),
 *         workerIdleDurationSeconds: Number("int"),
 *         scaleOutWorkersPerMinute: Number("int"),
 *       },
 *       multiRegionConfiguration: { // MultiRegionConfiguration Union: only one key present
 *         regionSelection: { // RegionSelectionConfiguration
 *           regions: [ // AdditionalFleetRegions // required
 *             { // RegionConfiguration
 *               region: "STRING_VALUE", // required
 *             },
 *           ],
 *         },
 *       },
 *     },
 *   },
 *   tags: { // Tags
 *     "<keys>": "STRING_VALUE",
 *   },
 *   hostConfiguration: { // HostConfiguration
 *     scriptBody: "STRING_VALUE", // required
 *     scriptTimeoutSeconds: Number("int"),
 *   },
 * };
 * const command = new CreateFleetCommand(input);
 * const response = await client.send(command);
 * // { // CreateFleetResponse
 * //   fleetId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateFleetCommandInput - {@link CreateFleetCommandInput}
 * @returns {@link CreateFleetCommandOutput}
 * @see {@link CreateFleetCommandInput} for command's `input` shape.
 * @see {@link CreateFleetCommandOutput} for command's `response` shape.
 * @see {@link DeadlineClientResolvedConfig | config} for DeadlineClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  You don't have permission to perform the action.
 *
 * @throws {@link InternalServerErrorException} (server fault)
 *  Deadline Cloud can't process your request right now. Try again later.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The requested resource can't be found.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  You exceeded your service quota. Service quotas, also referred to as limits, are the maximum number of service resources or operations for your Amazon Web Services account.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  Your request exceeded a request rate quota.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request isn't valid. This can occur if your request contains malformed JSON or unsupported characters.
 *
 * @throws {@link DeadlineServiceException}
 * <p>Base exception class for all service exceptions from Deadline service.</p>
 *
 *
 * @public
 */
export class CreateFleetCommand extends command<CreateFleetCommandInput, CreateFleetCommandOutput>(
  _ep0,
  _mw0,
  "CreateFleet",
  CreateFleet$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateFleetRequest;
      output: CreateFleetResponse;
    };
    sdk: {
      input: CreateFleetCommandInput;
      output: CreateFleetCommandOutput;
    };
  };
}
