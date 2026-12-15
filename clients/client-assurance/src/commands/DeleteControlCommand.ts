// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteControlInput, DeleteControlOutput } from "../models/models_0";
import { DeleteControl$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteControlCommand}.
 */
export interface DeleteControlCommandInput extends DeleteControlInput {}
/**
 * @public
 *
 * The output of {@link DeleteControlCommand}.
 */
export interface DeleteControlCommandOutput extends DeleteControlOutput, __MetadataBearer {}

/**
 * <p>Deletes a custom control. The operation also removes any associated evaluation metadata (control intents and workflow type).</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, DeleteControlCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, DeleteControlCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // DeleteControlInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 * };
 * const command = new DeleteControlCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteControlCommandInput - {@link DeleteControlCommandInput}
 * @returns {@link DeleteControlCommandOutput}
 * @see {@link DeleteControlCommandInput} for command's `input` shape.
 * @see {@link DeleteControlCommandOutput} for command's `response` shape.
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
 * @example Delete a control
 * ```javascript
 * // Deletes a custom control from the payments team's draft framework, before it is published, once it no longer applies to the payments-prod assessment.
 * const input = {
 *   controlId: "PAY-1.1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "payments-pci-dss",
 *   frameworkVersion: "1.0"
 * };
 * const command = new DeleteControlCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteControlCommand extends command<DeleteControlCommandInput, DeleteControlCommandOutput>(
  _ep0,
  _mw0,
  "DeleteControl",
  DeleteControl$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteControlInput;
      output: {};
    };
    sdk: {
      input: DeleteControlCommandInput;
      output: DeleteControlCommandOutput;
    };
  };
}
