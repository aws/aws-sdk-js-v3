// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetControlStatusInput, GetControlStatusOutput } from "../models/models_0";
import { GetControlStatus$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetControlStatusCommand}.
 */
export interface GetControlStatusCommandInput extends GetControlStatusInput {}
/**
 * @public
 *
 * The output of {@link GetControlStatusCommand}.
 */
export interface GetControlStatusCommandOutput extends GetControlStatusOutput, __MetadataBearer {}

/**
 * <p>Retrieves the effective compliance status of a control in a project. The status combines the most recent assessment of the control with the not-applicable decisions that you declare on the control or its requirements. The framework version must be enabled in the project.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetControlStatusCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetControlStatusCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetControlStatusInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 * };
 * const command = new GetControlStatusCommand(input);
 * const response = await client.send(command);
 * // { // GetControlStatusOutput
 * //   controlId: "STRING_VALUE", // required
 * //   controlGroupId: "STRING_VALUE",
 * //   status: "COMPLIANT" || "NEEDS_ATTENTION" || "NOT_APPLICABLE" || "NOT_ASSESSED", // required
 * //   outcomePercentage: Number("double"),
 * //   applicableRequirementCount: Number("int"), // required
 * //   excludedRequirementCount: Number("int"), // required
 * //   statusOverride: { // StatusOverride
 * //     type: "NOT_APPLICABLE" || "NONE", // required
 * //     justification: "STRING_VALUE", // required
 * //     declaredBy: "STRING_VALUE", // required
 * //     declaredAt: new Date("TIMESTAMP"), // required
 * //   },
 * //   lastAssessmentId: "STRING_VALUE",
 * //   lastAssessedAt: new Date("TIMESTAMP"),
 * //   lastAssessmentStatus: "SCHEDULED" || "IN_PROGRESS" || "NEEDS_ATTENTION" || "FINISHED" || "NOT_APPLICABLE" || "ERROR" || "USER_ERROR",
 * //   requirementStatuses: [ // RequirementStatusList // required
 * //     { // RequirementStatus
 * //       requirementId: "STRING_VALUE", // required
 * //       description: "STRING_VALUE", // required
 * //       status: "met" || "partial" || "not_met" || "not_applicable" || "unable_to_assess", // required
 * //       statusOverride: {
 * //         type: "NOT_APPLICABLE" || "NONE", // required
 * //         justification: "STRING_VALUE", // required
 * //         declaredBy: "STRING_VALUE", // required
 * //         declaredAt: new Date("TIMESTAMP"), // required
 * //       },
 * //       rationale: "STRING_VALUE",
 * //       taskId: "STRING_VALUE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetControlStatusCommandInput - {@link GetControlStatusCommandInput}
 * @returns {@link GetControlStatusCommandOutput}
 * @see {@link GetControlStatusCommandInput} for command's `input` shape.
 * @see {@link GetControlStatusCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>A conflict occurred (for example, resource already exists).</p>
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
 * @public
 */
export class GetControlStatusCommand extends command<GetControlStatusCommandInput, GetControlStatusCommandOutput>(
  _ep0,
  _mw0,
  "GetControlStatus",
  GetControlStatus$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetControlStatusInput;
      output: GetControlStatusOutput;
    };
    sdk: {
      input: GetControlStatusCommandInput;
      output: GetControlStatusCommandOutput;
    };
  };
}
