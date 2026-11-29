// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DisassociateWorkspaceAgenticContextsRequest,
  DisassociateWorkspaceAgenticContextsResult,
} from "../models/models_0";
import { DisassociateWorkspaceAgenticContexts$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DisassociateWorkspaceAgenticContextsCommand}.
 */
export interface DisassociateWorkspaceAgenticContextsCommandInput extends DisassociateWorkspaceAgenticContextsRequest {}
/**
 * @public
 *
 * The output of {@link DisassociateWorkspaceAgenticContextsCommand}.
 */
export interface DisassociateWorkspaceAgenticContextsCommandOutput extends DisassociateWorkspaceAgenticContextsResult, __MetadataBearer {}

/**
 * <p>Disassociates agentic contexts from the specified WorkSpace. The operation ignores contexts that aren't associated with the WorkSpace. If the WorkSpace is in a state that doesn't allow the change, the operation returns <code>ConflictException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, DisassociateWorkspaceAgenticContextsCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, DisassociateWorkspaceAgenticContextsCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // DisassociateWorkspaceAgenticContextsRequest
 *   WorkspaceId: "STRING_VALUE", // required
 *   AgenticContextIds: [ // WorkspaceAgenticContextIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new DisassociateWorkspaceAgenticContextsCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DisassociateWorkspaceAgenticContextsCommandInput - {@link DisassociateWorkspaceAgenticContextsCommandInput}
 * @returns {@link DisassociateWorkspaceAgenticContextsCommandOutput}
 * @see {@link DisassociateWorkspaceAgenticContextsCommandInput} for command's `input` shape.
 * @see {@link DisassociateWorkspaceAgenticContextsCommandOutput} for command's `response` shape.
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
 * @example Example – Removing a context from a WorkSpace
 * ```javascript
 * // The following example removes a context from an agentic WorkSpace.
 * const input = {
 *   AgenticContextIds: [
 *     "wsactx-e5f6g7h8"
 *   ],
 *   WorkspaceId: "ws-dk1example1"
 * };
 * const command = new DisassociateWorkspaceAgenticContextsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DisassociateWorkspaceAgenticContextsCommand extends command<DisassociateWorkspaceAgenticContextsCommandInput, DisassociateWorkspaceAgenticContextsCommandOutput>(
  _ep0,
  _mw0,
  "DisassociateWorkspaceAgenticContexts",
  DisassociateWorkspaceAgenticContexts$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DisassociateWorkspaceAgenticContextsRequest;
      output: {};
    };
    sdk: {
      input: DisassociateWorkspaceAgenticContextsCommandInput;
      output: DisassociateWorkspaceAgenticContextsCommandOutput;
    };
  };
}
