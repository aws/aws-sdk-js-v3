// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DisassociateWorkspaceAgenticConnectorsRequest,
  DisassociateWorkspaceAgenticConnectorsResult,
} from "../models/models_0";
import { DisassociateWorkspaceAgenticConnectors$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DisassociateWorkspaceAgenticConnectorsCommand}.
 */
export interface DisassociateWorkspaceAgenticConnectorsCommandInput extends DisassociateWorkspaceAgenticConnectorsRequest {}
/**
 * @public
 *
 * The output of {@link DisassociateWorkspaceAgenticConnectorsCommand}.
 */
export interface DisassociateWorkspaceAgenticConnectorsCommandOutput extends DisassociateWorkspaceAgenticConnectorsResult, __MetadataBearer {}

/**
 * <p>Disassociates agentic connectors from the specified WorkSpace. The operation ignores connectors that aren't associated with the WorkSpace. If the WorkSpace is in a state that doesn't allow the change, the operation returns <code>ConflictException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, DisassociateWorkspaceAgenticConnectorsCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, DisassociateWorkspaceAgenticConnectorsCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // DisassociateWorkspaceAgenticConnectorsRequest
 *   WorkspaceId: "STRING_VALUE", // required
 *   AgenticConnectorIds: [ // WorkspaceAgenticConnectorIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new DisassociateWorkspaceAgenticConnectorsCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DisassociateWorkspaceAgenticConnectorsCommandInput - {@link DisassociateWorkspaceAgenticConnectorsCommandInput}
 * @returns {@link DisassociateWorkspaceAgenticConnectorsCommandOutput}
 * @see {@link DisassociateWorkspaceAgenticConnectorsCommandInput} for command's `input` shape.
 * @see {@link DisassociateWorkspaceAgenticConnectorsCommandOutput} for command's `response` shape.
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
 * @example Example – Removing a connector from a WorkSpace
 * ```javascript
 * // The following example removes a connector from an agentic WorkSpace.
 * const input = {
 *   AgenticConnectorIds: [
 *     "wsacn-jira"
 *   ],
 *   WorkspaceId: "ws-dk1example1"
 * };
 * const command = new DisassociateWorkspaceAgenticConnectorsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DisassociateWorkspaceAgenticConnectorsCommand extends command<DisassociateWorkspaceAgenticConnectorsCommandInput, DisassociateWorkspaceAgenticConnectorsCommandOutput>(
  _ep0,
  _mw0,
  "DisassociateWorkspaceAgenticConnectors",
  DisassociateWorkspaceAgenticConnectors$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DisassociateWorkspaceAgenticConnectorsRequest;
      output: {};
    };
    sdk: {
      input: DisassociateWorkspaceAgenticConnectorsCommandInput;
      output: DisassociateWorkspaceAgenticConnectorsCommandOutput;
    };
  };
}
