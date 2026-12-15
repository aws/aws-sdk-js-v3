// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartTelemetryEvaluationForOrganizationInput } from "../models/models_0";
import { StartTelemetryEvaluationForOrganization$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartTelemetryEvaluationForOrganizationCommand}.
 */
export interface StartTelemetryEvaluationForOrganizationCommandInput extends StartTelemetryEvaluationForOrganizationInput {}
/**
 * @public
 *
 * The output of {@link StartTelemetryEvaluationForOrganizationCommand}.
 */
export interface StartTelemetryEvaluationForOrganizationCommandOutput extends __MetadataBearer {}

/**
 * This actions begins onboarding the organization and all member accounts to the telemetry config feature.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ObservabilityAdminClient, StartTelemetryEvaluationForOrganizationCommand } from "@aws-sdk/client-observabilityadmin"; // ES Modules import
 * // const { ObservabilityAdminClient, StartTelemetryEvaluationForOrganizationCommand } = require("@aws-sdk/client-observabilityadmin"); // CommonJS import
 * // import type { ObservabilityAdminClientConfig } from "@aws-sdk/client-observabilityadmin";
 * const config = {}; // type is ObservabilityAdminClientConfig
 * const client = new ObservabilityAdminClient(config);
 * const input = { // StartTelemetryEvaluationForOrganizationInput
 *   Regions: [ // Regions
 *     "STRING_VALUE",
 *   ],
 *   AllRegions: true || false,
 * };
 * const command = new StartTelemetryEvaluationForOrganizationCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param StartTelemetryEvaluationForOrganizationCommandInput - {@link StartTelemetryEvaluationForOrganizationCommandInput}
 * @returns {@link StartTelemetryEvaluationForOrganizationCommandOutput}
 * @see {@link StartTelemetryEvaluationForOrganizationCommandInput} for command's `input` shape.
 * @see {@link StartTelemetryEvaluationForOrganizationCommandOutput} for command's `response` shape.
 * @see {@link ObservabilityAdminClientResolvedConfig | config} for ObservabilityAdminClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * Indicates you don't have permissions to perform the requested operation. The user or role that is making the request must have at least
 * one IAM permissions policy attached that grants the required permissions. For more information, see [Access management for Amazon Web
 * Services resources](https://docs.aws.amazon.com/IAM/latest/UserGuide/access.html) in the IAM user guide.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * Indicates the request has failed to process because of an unknown server error, exception, or failure.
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
export class StartTelemetryEvaluationForOrganizationCommand extends command<StartTelemetryEvaluationForOrganizationCommandInput, StartTelemetryEvaluationForOrganizationCommandOutput>(
  _ep0,
  _mw0,
  "StartTelemetryEvaluationForOrganization",
  StartTelemetryEvaluationForOrganization$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartTelemetryEvaluationForOrganizationInput;
      output: {};
    };
    sdk: {
      input: StartTelemetryEvaluationForOrganizationCommandInput;
      output: StartTelemetryEvaluationForOrganizationCommandOutput;
    };
  };
}
