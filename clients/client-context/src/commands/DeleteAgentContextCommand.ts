// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteAgentContextRequest, DeleteAgentContextResponse } from "../models/models_0";
import { DeleteAgentContext$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteAgentContextCommand}.
 */
export interface DeleteAgentContextCommandInput extends DeleteAgentContextRequest {}
/**
 * @public
 *
 * The output of {@link DeleteAgentContextCommand}.
 */
export interface DeleteAgentContextCommandOutput extends DeleteAgentContextResponse, __MetadataBearer {}

/**
 * <p>Deletes an agent context. Deletion is asynchronous. An agent context that does not exist or is already being deleted returns ResourceNotFoundException.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, DeleteAgentContextCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, DeleteAgentContextCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // DeleteAgentContextRequest
 *   agentContextId: "STRING_VALUE", // required
 * };
 * const command = new DeleteAgentContextCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteAgentContextCommandInput - {@link DeleteAgentContextCommandInput}
 * @returns {@link DeleteAgentContextCommandOutput}
 * @see {@link DeleteAgentContextCommandInput} for command's `input` shape.
 * @see {@link DeleteAgentContextCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. Check the resource's current state before you retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource was not found. Check that the ID is correct and that the resource exists in your account and Region.</p>
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have sufficient access to perform this operation. Verify that you have permission to perform the operation on the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an internal error. Retry the request.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because it exceeded a request rate quota. Wait, then retry the request.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints of the operation. Correct the input before you retry the request.</p>
 *
 * @throws {@link ContextServiceException}
 * <p>Base exception class for all service exceptions from Context service.</p>
 *
 *
 * @example Delete an agent context
 * ```javascript
 * // The following example deletes the agent context ac-8d2b6f1e4a9c4e37b5d0a2c8f6e1b394; deletion is asynchronous, and the agent context no longer appears in GetAgentContext or ListAgentContexts as soon as deletion starts.
 * const input = {
 *   agentContextId: "ac-8d2b6f1e4a9c4e37b5d0a2c8f6e1b394"
 * };
 * const command = new DeleteAgentContextCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteAgentContextCommand extends command<DeleteAgentContextCommandInput, DeleteAgentContextCommandOutput>(
  _ep0,
  _mw0,
  "DeleteAgentContext",
  DeleteAgentContext$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteAgentContextRequest;
      output: {};
    };
    sdk: {
      input: DeleteAgentContextCommandInput;
      output: DeleteAgentContextCommandOutput;
    };
  };
}
