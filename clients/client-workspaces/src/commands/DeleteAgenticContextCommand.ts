// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteAgenticContextRequest, DeleteAgenticContextResult } from "../models/models_0";
import { DeleteAgenticContext$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteAgenticContextCommand}.
 */
export interface DeleteAgenticContextCommandInput extends DeleteAgenticContextRequest {}
/**
 * @public
 *
 * The output of {@link DeleteAgenticContextCommand}.
 */
export interface DeleteAgenticContextCommandOutput extends DeleteAgenticContextResult, __MetadataBearer {}

/**
 * <p>Deletes an agentic context. You can't undo this action. You can't delete a context that a persona configuration or WorkSpace uses. If you try, the operation returns <code>ConflictException</code>, and its <code>ResourceId</code> identifies a persona configuration or WorkSpace that uses the context.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, DeleteAgenticContextCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, DeleteAgenticContextCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // DeleteAgenticContextRequest
 *   AgenticContextId: "STRING_VALUE", // required
 * };
 * const command = new DeleteAgenticContextCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteAgenticContextCommandInput - {@link DeleteAgenticContextCommandInput}
 * @returns {@link DeleteAgenticContextCommandOutput}
 * @see {@link DeleteAgenticContextCommandInput} for command's `input` shape.
 * @see {@link DeleteAgenticContextCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of a resource, for example because a name is already in use or the resource is still in use. Resolve the conflict, and then retry your request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource could not be found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled. Retry the request with exponential backoff.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>Your request failed validation. Check the error message for the parameter that isn't valid.</p>
 *
 * @throws {@link WorkSpacesServiceException}
 * <p>Base exception class for all service exceptions from WorkSpaces service.</p>
 *
 *
 * @example Example – Deleting a context
 * ```javascript
 * // The following example deletes a context.
 * const input = {
 *   AgenticContextId: "wsactx-e5f6g7h8"
 * };
 * const command = new DeleteAgenticContextCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteAgenticContextCommand extends command<DeleteAgenticContextCommandInput, DeleteAgenticContextCommandOutput>(
  _ep0,
  _mw0,
  "DeleteAgenticContext",
  DeleteAgenticContext$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteAgenticContextRequest;
      output: {};
    };
    sdk: {
      input: DeleteAgenticContextCommandInput;
      output: DeleteAgenticContextCommandOutput;
    };
  };
}
