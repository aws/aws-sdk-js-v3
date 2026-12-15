// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListEnvironmentsRequest, ListEnvironmentsResponse } from "../models/models_0";
import { ListEnvironments$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListEnvironmentsCommand}.
 */
export interface ListEnvironmentsCommandInput extends ListEnvironmentsRequest {}
/**
 * @public
 *
 * The output of {@link ListEnvironmentsCommand}.
 */
export interface ListEnvironmentsCommandOutput extends ListEnvironmentsResponse, __MetadataBearer {}

/**
 * <p>Returns a list of the environments for a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ListEnvironmentsCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ListEnvironmentsCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ListEnvironmentsRequest
 *   AppName: "STRING_VALUE", // required
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 * };
 * const command = new ListEnvironmentsCommand(input);
 * const response = await client.send(command);
 * // { // ListEnvironmentsResponse
 * //   Environments: [ // EnvironmentSummaryList // required
 * //     { // EnvironmentSummary
 * //       AppName: "STRING_VALUE", // required
 * //       EnvironmentName: "STRING_VALUE", // required
 * //       EnvironmentArn: "STRING_VALUE", // required
 * //       Type: "PRODUCTION" || "PREVIEW" || "CUSTOM", // required
 * //       SourceConfig: { // EnvironmentSourceConfig Union: only one key present
 * //         GitSource: { // EnvironmentGitSource
 * //           BranchMatchPatterns: [ // BranchMatchPatterns // required
 * //             "STRING_VALUE",
 * //           ],
 * //           DeploymentTriggerEvents: [ // DeploymentTriggerEvents
 * //             "PUSH" || "PULL_REQUEST" || "FORK_PULL_REQUEST",
 * //           ],
 * //         },
 * //       },
 * //       WafLogConfigs: [ // WafLogConfigList
 * //         { // WafLogConfig
 * //           CloudWatchLogsConfig: { // WafCloudWatchLogsDeliveryConfig
 * //             Status: "ENABLED" || "DISABLED", // required
 * //             SamplingRate: Number("int"),
 * //             Scope: "ALL_REQUESTS" || "BLOCKED_ONLY",
 * //             LogGroupArn: "STRING_VALUE",
 * //           },
 * //           S3Config: { // WafS3DeliveryConfig
 * //             Status: "ENABLED" || "DISABLED", // required
 * //             SamplingRate: Number("int"),
 * //             Scope: "ALL_REQUESTS" || "BLOCKED_ONLY",
 * //             BucketArn: "STRING_VALUE",
 * //           },
 * //         },
 * //       ],
 * //       Web: { // EnvironmentWebConfigSummary
 * //         AccessLogConfig: { // AccessLogConfig
 * //           CloudWatchLogsConfig: { // CloudWatchLogsDeliveryConfig
 * //             Status: "ENABLED" || "DISABLED", // required
 * //             SamplingRate: Number("int"),
 * //             LogGroupArn: "STRING_VALUE",
 * //           },
 * //           S3Config: { // S3DeliveryConfig
 * //             Status: "ENABLED" || "DISABLED", // required
 * //             SamplingRate: Number("int"),
 * //             BucketArn: "STRING_VALUE",
 * //           },
 * //         },
 * //       },
 * //       Backend: { // EnvironmentBackendSummary
 * //         DatabaseLogConfig: { // DatabaseLogConfig
 * //           CloudWatchLogsConfig: { // DatabaseCloudWatchLogsDeliveryConfig
 * //             Status: "ENABLED" || "DISABLED", // required
 * //             SamplingRate: Number("int"),
 * //             LogGroupArn: "STRING_VALUE",
 * //           },
 * //           S3Config: { // DatabaseS3DeliveryConfig
 * //             Status: "ENABLED" || "DISABLED", // required
 * //             SamplingRate: Number("int"),
 * //             BucketArn: "STRING_VALUE",
 * //           },
 * //         },
 * //       },
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       UpdatedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListEnvironmentsCommandInput - {@link ListEnvironmentsCommandInput}
 * @returns {@link ListEnvironmentsCommandOutput}
 * @see {@link ListEnvironmentsCommandInput} for command's `input` shape.
 * @see {@link ListEnvironmentsCommandOutput} for command's `response` shape.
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
export class ListEnvironmentsCommand extends command<ListEnvironmentsCommandInput, ListEnvironmentsCommandOutput>(
  _ep0,
  _mw0,
  "ListEnvironments",
  ListEnvironments$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListEnvironmentsRequest;
      output: ListEnvironmentsResponse;
    };
    sdk: {
      input: ListEnvironmentsCommandInput;
      output: ListEnvironmentsCommandOutput;
    };
  };
}
