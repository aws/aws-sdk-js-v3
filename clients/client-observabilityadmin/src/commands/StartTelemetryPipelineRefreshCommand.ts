// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartTelemetryPipelineRefreshInput, StartTelemetryPipelineRefreshOutput } from "../models/models_0";
import { StartTelemetryPipelineRefresh$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartTelemetryPipelineRefreshCommand}.
 */
export interface StartTelemetryPipelineRefreshCommandInput extends StartTelemetryPipelineRefreshInput {}
/**
 * @public
 *
 * The output of {@link StartTelemetryPipelineRefreshCommand}.
 */
export interface StartTelemetryPipelineRefreshCommandOutput extends StartTelemetryPipelineRefreshOutput, __MetadataBearer {}

/**
 * Starts a refresh of an external-cloud telemetry pipeline. The refresh re-reads the connector's telemetry manifest and re-discovers the
 * sources in scope.
 *
 * The pipeline must be in the `ACTIVE` or `UPDATE_FAILED` state, with no refresh already running. You can use `GetTelemetryPipeline` to
 * track the refresh.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ObservabilityAdminClient, StartTelemetryPipelineRefreshCommand } from "@aws-sdk/client-observabilityadmin"; // ES Modules import
 * // const { ObservabilityAdminClient, StartTelemetryPipelineRefreshCommand } = require("@aws-sdk/client-observabilityadmin"); // CommonJS import
 * // import type { ObservabilityAdminClientConfig } from "@aws-sdk/client-observabilityadmin";
 * const config = {}; // type is ObservabilityAdminClientConfig
 * const client = new ObservabilityAdminClient(config);
 * const input = { // StartTelemetryPipelineRefreshInput
 *   PipelineIdentifier: "STRING_VALUE", // required
 * };
 * const command = new StartTelemetryPipelineRefreshCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param StartTelemetryPipelineRefreshCommandInput - {@link StartTelemetryPipelineRefreshCommandInput}
 * @returns {@link StartTelemetryPipelineRefreshCommandOutput}
 * @see {@link StartTelemetryPipelineRefreshCommandInput} for command's `input` shape.
 * @see {@link StartTelemetryPipelineRefreshCommandOutput} for command's `response` shape.
 * @see {@link ObservabilityAdminClientResolvedConfig | config} for ObservabilityAdminClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * Indicates you don't have permissions to perform the requested operation. The user or role that is making the request must have at least
 * one IAM permissions policy attached that grants the required permissions. For more information, see [Access management for Amazon Web
 * Services resources](https://docs.aws.amazon.com/IAM/latest/UserGuide/access.html) in the IAM user guide.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The requested operation conflicts with the current state of the specified resource or with another request.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * Indicates the request has failed to process because of an unknown server error, exception, or failure.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource (such as a telemetry rule) could not be found.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * The request throughput limit was exceeded.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * Indicates input validation failed. Check your request parameters and retry the request.
 *
 * @throws {@link ObservabilityAdminServiceException}
 *
 * Base exception class for all service exceptions from ObservabilityAdmin service.
 *
 * @public
 */
export class StartTelemetryPipelineRefreshCommand extends command<StartTelemetryPipelineRefreshCommandInput, StartTelemetryPipelineRefreshCommandOutput>(
  _ep0,
  _mw0,
  "StartTelemetryPipelineRefresh",
  StartTelemetryPipelineRefresh$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartTelemetryPipelineRefreshInput;
      output: {};
    };
    sdk: {
      input: StartTelemetryPipelineRefreshCommandInput;
      output: StartTelemetryPipelineRefreshCommandOutput;
    };
  };
}
