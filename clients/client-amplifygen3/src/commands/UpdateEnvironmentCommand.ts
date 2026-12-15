// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateEnvironmentRequest, UpdateEnvironmentResponse } from "../models/models_0";
import { UpdateEnvironment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateEnvironmentCommand}.
 */
export interface UpdateEnvironmentCommandInput extends UpdateEnvironmentRequest {}
/**
 * @public
 *
 * The output of {@link UpdateEnvironmentCommand}.
 */
export interface UpdateEnvironmentCommandOutput extends UpdateEnvironmentResponse, __MetadataBearer {}

/**
 * <p>Updates an environment for a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, UpdateEnvironmentCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, UpdateEnvironmentCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // UpdateEnvironmentRequest
 *   AppName: "STRING_VALUE", // required
 *   EnvironmentName: "STRING_VALUE", // required
 *   EnvironmentRoleArn: "STRING_VALUE",
 *   EnvironmentRolePermissionMode: "SCOPED" || "FULL",
 *   SourceConfig: { // EnvironmentUpdateSourceConfigRequest Union: only one key present
 *     GitSource: { // EnvironmentGitSourceRequest
 *       BranchMatchPatterns: [ // BranchMatchPatterns // required
 *         "STRING_VALUE",
 *       ],
 *       DeploymentTriggerEvents: [ // DeploymentTriggerEvents
 *         "PUSH" || "PULL_REQUEST" || "FORK_PULL_REQUEST",
 *       ],
 *     },
 *     NoSource: {},
 *   },
 *   WafLogConfigs: [ // WafLogConfigRequestList
 *     { // WafLogConfigRequest
 *       CloudWatchLogsConfig: { // WafCloudWatchLogsDeliveryConfigRequest
 *         Status: "ENABLED" || "DISABLED", // required
 *         SamplingRate: Number("int"),
 *         Scope: "ALL_REQUESTS" || "BLOCKED_ONLY",
 *       },
 *       S3Config: { // WafS3DeliveryConfigRequest
 *         Status: "ENABLED" || "DISABLED", // required
 *         SamplingRate: Number("int"),
 *         Scope: "ALL_REQUESTS" || "BLOCKED_ONLY",
 *         BucketArn: "STRING_VALUE",
 *       },
 *     },
 *   ],
 *   GradualRolloutConfig: { // GradualRolloutConfig Union: only one key present
 *     PresetConfig: { // PresetConfig
 *       Preset: "ALL_AT_ONCE" || "CANARY_10_PERCENT_5_MINUTES" || "CANARY_10_PERCENT_15_MINUTES" || "CANARY_10_PERCENT_30_MINUTES" || "LINEAR_10_PERCENT_EVERY_1_MINUTE" || "LINEAR_10_PERCENT_EVERY_3_MINUTES" || "LINEAR_10_PERCENT_EVERY_10_MINUTES", // required
 *     },
 *   },
 *   Web: { // EnvironmentUpdateWebConfigRequest
 *     AccessLogConfig: { // AccessLogConfigRequest
 *       CloudWatchLogsConfig: { // CloudWatchLogsDeliveryConfigRequest
 *         Status: "ENABLED" || "DISABLED", // required
 *         SamplingRate: Number("int"),
 *       },
 *       S3Config: { // S3DeliveryConfigRequest
 *         Status: "ENABLED" || "DISABLED", // required
 *         SamplingRate: Number("int"),
 *         BucketArn: "STRING_VALUE",
 *       },
 *     },
 *     EnvironmentAliasConfig: { // EnvironmentAliasConfig
 *       RoutingMode: "AUTO_ROUTE_TO_LATEST" || "MANUAL",
 *     },
 *     SkewProtectionConfig: { // SkewProtectionConfig
 *       Status: "ENABLED" || "DISABLED",
 *       CookieMaxAgeSeconds: Number("int"),
 *     },
 *   },
 *   Backend: { // EnvironmentUpdateBackendRequest
 *     Auth: "STRING_VALUE",
 *     Database: { // DatabaseConfigRequest
 *       MaxBackendCapacityUnits: Number("int"),
 *       BackupRetentionDays: Number("int"),
 *     },
 *     DatabaseLogConfig: { // DatabaseLogConfigRequest
 *       CloudWatchLogsConfig: { // DatabaseCloudWatchLogsDeliveryConfigRequest
 *         Status: "ENABLED" || "DISABLED", // required
 *         SamplingRate: Number("int"),
 *       },
 *       S3Config: { // DatabaseS3DeliveryConfigRequest
 *         Status: "ENABLED" || "DISABLED", // required
 *         SamplingRate: Number("int"),
 *         BucketArn: "STRING_VALUE",
 *       },
 *     },
 *   },
 *   NetworkConfig: { // EnvironmentUpdateNetworkConfigRequest
 *     BuildNetworkConnectorArn: "STRING_VALUE",
 *     ComputeNetworkConnectorArn: "STRING_VALUE",
 *   },
 * };
 * const command = new UpdateEnvironmentCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateEnvironmentCommandInput - {@link UpdateEnvironmentCommandInput}
 * @returns {@link UpdateEnvironmentCommandOutput}
 * @see {@link UpdateEnvironmentCommandInput} for command's `input` shape.
 * @see {@link UpdateEnvironmentCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota for your account.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class UpdateEnvironmentCommand extends command<UpdateEnvironmentCommandInput, UpdateEnvironmentCommandOutput>(
  _ep0,
  _mw0,
  "UpdateEnvironment",
  UpdateEnvironment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateEnvironmentRequest;
      output: {};
    };
    sdk: {
      input: UpdateEnvironmentCommandInput;
      output: UpdateEnvironmentCommandOutput;
    };
  };
}
