// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DisassociateWorkspaceModelsRequest, DisassociateWorkspaceModelsResult } from "../models/models_0";
import { DisassociateWorkspaceModels$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DisassociateWorkspaceModelsCommand}.
 */
export interface DisassociateWorkspaceModelsCommandInput extends DisassociateWorkspaceModelsRequest {}
/**
 * @public
 *
 * The output of {@link DisassociateWorkspaceModelsCommand}.
 */
export interface DisassociateWorkspaceModelsCommandOutput extends DisassociateWorkspaceModelsResult, __MetadataBearer {}

/**
 * <p>Disassociates models from the specified WorkSpace. The operation ignores models that aren't associated with the WorkSpace. A WorkSpace must keep at least one model. If the request would remove the last model, the operation returns <code>ValidationException</code>. If the WorkSpace is in a state that doesn't allow the change, the operation returns <code>ConflictException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, DisassociateWorkspaceModelsCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, DisassociateWorkspaceModelsCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // DisassociateWorkspaceModelsRequest
 *   WorkspaceId: "STRING_VALUE", // required
 *   ModelIds: [ // WorkspaceModelIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new DisassociateWorkspaceModelsCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DisassociateWorkspaceModelsCommandInput - {@link DisassociateWorkspaceModelsCommandInput}
 * @returns {@link DisassociateWorkspaceModelsCommandOutput}
 * @see {@link DisassociateWorkspaceModelsCommandInput} for command's `input` shape.
 * @see {@link DisassociateWorkspaceModelsCommandOutput} for command's `response` shape.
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
 * @example Example – Removing a model from a WorkSpace
 * ```javascript
 * // The following example removes a model from an agentic WorkSpace.
 * const input = {
 *   ModelIds: [
 *     "anthropic.claude-opus-5-5"
 *   ],
 *   WorkspaceId: "ws-dk1example1"
 * };
 * const command = new DisassociateWorkspaceModelsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DisassociateWorkspaceModelsCommand extends command<DisassociateWorkspaceModelsCommandInput, DisassociateWorkspaceModelsCommandOutput>(
  _ep0,
  _mw0,
  "DisassociateWorkspaceModels",
  DisassociateWorkspaceModels$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DisassociateWorkspaceModelsRequest;
      output: {};
    };
    sdk: {
      input: DisassociateWorkspaceModelsCommandInput;
      output: DisassociateWorkspaceModelsCommandOutput;
    };
  };
}
