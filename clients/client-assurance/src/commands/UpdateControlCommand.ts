// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateControlInput, UpdateControlOutput } from "../models/models_0";
import { UpdateControl$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateControlCommand}.
 */
export interface UpdateControlCommandInput extends UpdateControlInput {}
/**
 * @public
 *
 * The output of {@link UpdateControlCommand}.
 */
export interface UpdateControlCommandOutput extends UpdateControlOutput, __MetadataBearer {}

/**
 * <p>Updates a custom control. Supply only the fields you want to change; the operation leaves omitted fields unchanged.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, UpdateControlCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, UpdateControlCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // UpdateControlInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   parentControlId: "STRING_VALUE",
 *   title: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   requirements: [ // RequirementList
 *     { // Requirement
 *       id: "STRING_VALUE", // required
 *       description: "STRING_VALUE", // required
 *     },
 *   ],
 *   displayOrder: Number("int"),
 *   controlIntents: [ // ControlIntentList
 *     "STRING_VALUE",
 *   ],
 *   workflowType: "automated-scan" || "document" || "hybrid",
 * };
 * const command = new UpdateControlCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateControlCommandInput - {@link UpdateControlCommandInput}
 * @returns {@link UpdateControlCommandOutput}
 * @see {@link UpdateControlCommandInput} for command's `input` shape.
 * @see {@link UpdateControlCommandOutput} for command's `response` shape.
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
 * @example Update a control
 * ```javascript
 * // Revises the description of a custom control in the payments team's draft framework, before it is published, to clarify what the payments-prod assessment will check for.
 * const input = {
 *   controlId: "PAY-1.1",
 *   description: "Requires cardholder data at rest to be encrypted with a customer-managed KMS key.",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "payments-pci-dss",
 *   frameworkVersion: "1.0"
 * };
 * const command = new UpdateControlCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateControlCommand extends command<UpdateControlCommandInput, UpdateControlCommandOutput>(
  _ep0,
  _mw0,
  "UpdateControl",
  UpdateControl$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateControlInput;
      output: {};
    };
    sdk: {
      input: UpdateControlCommandInput;
      output: UpdateControlCommandOutput;
    };
  };
}
