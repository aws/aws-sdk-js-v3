// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartAssessmentInput, StartAssessmentOutput } from "../models/models_0";
import { StartAssessment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartAssessmentCommand}.
 */
export interface StartAssessmentCommandInput extends StartAssessmentInput {}
/**
 * @public
 *
 * The output of {@link StartAssessmentCommand}.
 */
export interface StartAssessmentCommandOutput extends StartAssessmentOutput, __MetadataBearer {}

/**
 * <p>Begins a new assessment for a control or framework.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, StartAssessmentCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, StartAssessmentCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // StartAssessmentInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE",
 *   project: "STRING_VALUE", // required
 *   context: "STRING_VALUE",
 * };
 * const command = new StartAssessmentCommand(input);
 * const response = await client.send(command);
 * // { // StartAssessmentOutput
 * //   assessmentId: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param StartAssessmentCommandInput - {@link StartAssessmentCommandInput}
 * @returns {@link StartAssessmentCommandOutput}
 * @see {@link StartAssessmentCommandInput} for command's `input` shape.
 * @see {@link StartAssessmentCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation.</p>
 *
 * @throws {@link AssuranceServiceException}
 * <p>Base exception class for all service exceptions from Assurance service.</p>
 *
 *
 * @example Start a PCI-DSS assessment
 * ```javascript
 * // Begins a PCI-DSS 4.0 assessment for a control in the payments-prod project.
 * const input = {
 *   controlId: "8.2.1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod"
 * };
 * const command = new StartAssessmentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   assessmentId: "1773480600000"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class StartAssessmentCommand extends command<StartAssessmentCommandInput, StartAssessmentCommandOutput>(
  _ep0,
  _mw0,
  "StartAssessment",
  StartAssessment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartAssessmentInput;
      output: StartAssessmentOutput;
    };
    sdk: {
      input: StartAssessmentCommandInput;
      output: StartAssessmentCommandOutput;
    };
  };
}
