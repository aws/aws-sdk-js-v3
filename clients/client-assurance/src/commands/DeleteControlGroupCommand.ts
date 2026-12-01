// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteControlGroupInput, DeleteControlGroupOutput } from "../models/models_0";
import { DeleteControlGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteControlGroupCommand}.
 */
export interface DeleteControlGroupCommandInput extends DeleteControlGroupInput {}
/**
 * @public
 *
 * The output of {@link DeleteControlGroupCommand}.
 */
export interface DeleteControlGroupCommandOutput extends DeleteControlGroupOutput, __MetadataBearer {}

/**
 * <p>Deletes a control group. The group must be empty (no child controls) before you delete it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, DeleteControlGroupCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, DeleteControlGroupCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // DeleteControlGroupInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 * };
 * const command = new DeleteControlGroupCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteControlGroupCommandInput - {@link DeleteControlGroupCommandInput}
 * @returns {@link DeleteControlGroupCommandOutput}
 * @see {@link DeleteControlGroupCommandInput} for command's `input` shape.
 * @see {@link DeleteControlGroupCommandOutput} for command's `response` shape.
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
 * @example Delete a control group
 * ```javascript
 * // Deletes an empty control group from the payments team's draft custom framework, before it is published, once its controls are no longer planned for payments-prod.
 * const input = {
 *   controlId: "PAY-1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "payments-pci-dss",
 *   frameworkVersion: "1.0"
 * };
 * const command = new DeleteControlGroupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteControlGroupCommand extends command<DeleteControlGroupCommandInput, DeleteControlGroupCommandOutput>(
  _ep0,
  _mw0,
  "DeleteControlGroup",
  DeleteControlGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteControlGroupInput;
      output: {};
    };
    sdk: {
      input: DeleteControlGroupCommandInput;
      output: DeleteControlGroupCommandOutput;
    };
  };
}
