// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateControlGroupInput, UpdateControlGroupOutput } from "../models/models_0";
import { UpdateControlGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateControlGroupCommand}.
 */
export interface UpdateControlGroupCommandInput extends UpdateControlGroupInput {}
/**
 * @public
 *
 * The output of {@link UpdateControlGroupCommand}.
 */
export interface UpdateControlGroupCommandOutput extends UpdateControlGroupOutput, __MetadataBearer {}

/**
 * <p>Updates a control group.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, UpdateControlGroupCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, UpdateControlGroupCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // UpdateControlGroupInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   title: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   displayOrder: Number("int"),
 * };
 * const command = new UpdateControlGroupCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateControlGroupCommandInput - {@link UpdateControlGroupCommandInput}
 * @returns {@link UpdateControlGroupCommandOutput}
 * @see {@link UpdateControlGroupCommandInput} for command's `input` shape.
 * @see {@link UpdateControlGroupCommandOutput} for command's `response` shape.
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
 * @example Update a control group
 * ```javascript
 * // Renames a control group in the payments team's draft custom framework, before it is published, so its title reflects the payments-prod scope.
 * const input = {
 *   controlId: "PAY-1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "payments-pci-dss",
 *   frameworkVersion: "1.0",
 *   title: "Payments data protection (payments-prod)"
 * };
 * const command = new UpdateControlGroupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateControlGroupCommand extends command<UpdateControlGroupCommandInput, UpdateControlGroupCommandOutput>(
  _ep0,
  _mw0,
  "UpdateControlGroup",
  UpdateControlGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateControlGroupInput;
      output: {};
    };
    sdk: {
      input: UpdateControlGroupCommandInput;
      output: UpdateControlGroupCommandOutput;
    };
  };
}
