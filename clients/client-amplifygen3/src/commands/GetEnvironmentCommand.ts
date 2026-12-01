// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetEnvironmentRequest, GetEnvironmentResponse } from "../models/models_0";
import { GetEnvironment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetEnvironmentCommand}.
 */
export interface GetEnvironmentCommandInput extends GetEnvironmentRequest {}
/**
 * @public
 *
 * The output of {@link GetEnvironmentCommand}.
 */
export interface GetEnvironmentCommandOutput extends GetEnvironmentResponse, __MetadataBearer {}

/**
 * <p>Retrieves an environment for a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetEnvironmentCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetEnvironmentCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetEnvironmentRequest
 *   AppName: "STRING_VALUE", // required
 *   EnvironmentName: "STRING_VALUE", // required
 * };
 * const command = new GetEnvironmentCommand(input);
 * const response = await client.send(command);
 * // { // GetEnvironmentResponse
 * //   AppName: "STRING_VALUE", // required
 * //   EnvironmentName: "STRING_VALUE", // required
 * //   EnvironmentArn: "STRING_VALUE", // required
 * //   Type: "PRODUCTION" || "PREVIEW" || "CUSTOM", // required
 * //   EnvironmentRoleArn: "STRING_VALUE", // required
 * //   EnvironmentRolePermissionMode: "SCOPED" || "FULL",
 * //   SourceConfig: { // EnvironmentSourceConfig Union: only one key present
 * //     GitSource: { // EnvironmentGitSource
 * //       BranchMatchPatterns: [ // BranchMatchPatterns // required
 * //         "STRING_VALUE",
 * //       ],
 * //       DeploymentTriggerEvents: [ // DeploymentTriggerEvents
 * //         "PUSH" || "PULL_REQUEST" || "FORK_PULL_REQUEST",
 * //       ],
 * //     },
 * //   },
 * //   WafLogConfigs: [ // WafLogConfigList
 * //     { // WafLogConfig
 * //       CloudWatchLogsConfig: { // WafCloudWatchLogsDeliveryConfig
 * //         Status: "ENABLED" || "DISABLED", // required
 * //         SamplingRate: Number("int"),
 * //         Scope: "ALL_REQUESTS" || "BLOCKED_ONLY",
 * //         LogGroupArn: "STRING_VALUE",
 * //       },
 * //       S3Config: { // WafS3DeliveryConfig
 * //         Status: "ENABLED" || "DISABLED", // required
 * //         SamplingRate: Number("int"),
 * //         Scope: "ALL_REQUESTS" || "BLOCKED_ONLY",
 * //         BucketArn: "STRING_VALUE",
 * //       },
 * //     },
 * //   ],
 * //   GradualRolloutConfig: { // GradualRolloutConfig Union: only one key present
 * //     PresetConfig: { // PresetConfig
 * //       Preset: "ALL_AT_ONCE" || "CANARY_10_PERCENT_5_MINUTES" || "CANARY_10_PERCENT_15_MINUTES" || "CANARY_10_PERCENT_30_MINUTES" || "LINEAR_10_PERCENT_EVERY_1_MINUTE" || "LINEAR_10_PERCENT_EVERY_3_MINUTES" || "LINEAR_10_PERCENT_EVERY_10_MINUTES", // required
 * //     },
 * //   },
 * //   Web: { // EnvironmentWebConfig
 * //     AccessLogConfig: { // AccessLogConfig
 * //       CloudWatchLogsConfig: { // CloudWatchLogsDeliveryConfig
 * //         Status: "ENABLED" || "DISABLED", // required
 * //         SamplingRate: Number("int"),
 * //         LogGroupArn: "STRING_VALUE",
 * //       },
 * //       S3Config: { // S3DeliveryConfig
 * //         Status: "ENABLED" || "DISABLED", // required
 * //         SamplingRate: Number("int"),
 * //         BucketArn: "STRING_VALUE",
 * //       },
 * //     },
 * //     EnvironmentAliasConfig: { // EnvironmentAliasConfig
 * //       RoutingMode: "AUTO_ROUTE_TO_LATEST" || "MANUAL",
 * //     },
 * //     SkewProtectionConfig: { // SkewProtectionConfig
 * //       Status: "ENABLED" || "DISABLED",
 * //       CookieMaxAgeSeconds: Number("int"),
 * //     },
 * //   },
 * //   Backend: { // EnvironmentBackend
 * //     Auth: "STRING_VALUE",
 * //     Database: { // DatabaseConfig
 * //       MaxBackendCapacityUnits: Number("int"),
 * //       BackupRetentionDays: Number("int"),
 * //     },
 * //     DatabaseLogConfig: { // DatabaseLogConfig
 * //       CloudWatchLogsConfig: { // DatabaseCloudWatchLogsDeliveryConfig
 * //         Status: "ENABLED" || "DISABLED", // required
 * //         SamplingRate: Number("int"),
 * //         LogGroupArn: "STRING_VALUE",
 * //       },
 * //       S3Config: { // DatabaseS3DeliveryConfig
 * //         Status: "ENABLED" || "DISABLED", // required
 * //         SamplingRate: Number("int"),
 * //         BucketArn: "STRING_VALUE",
 * //       },
 * //     },
 * //   },
 * //   NetworkConfig: { // EnvironmentNetworkConfig
 * //     BuildNetworkConnectorArn: "STRING_VALUE",
 * //     ComputeNetworkConnectorArn: "STRING_VALUE",
 * //   },
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   UpdatedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetEnvironmentCommandInput - {@link GetEnvironmentCommandInput}
 * @returns {@link GetEnvironmentCommandOutput}
 * @see {@link GetEnvironmentCommandInput} for command's `input` shape.
 * @see {@link GetEnvironmentCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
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
export class GetEnvironmentCommand extends command<GetEnvironmentCommandInput, GetEnvironmentCommandOutput>(
  _ep0,
  _mw0,
  "GetEnvironment",
  GetEnvironment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetEnvironmentRequest;
      output: GetEnvironmentResponse;
    };
    sdk: {
      input: GetEnvironmentCommandInput;
      output: GetEnvironmentCommandOutput;
    };
  };
}
