// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  AssociateWorkspaceAgenticConnectorsRequest,
  AssociateWorkspaceAgenticConnectorsResult,
} from "../models/models_0";
import { AssociateWorkspaceAgenticConnectors$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateWorkspaceAgenticConnectorsCommand}.
 */
export interface AssociateWorkspaceAgenticConnectorsCommandInput extends AssociateWorkspaceAgenticConnectorsRequest {}
/**
 * @public
 *
 * The output of {@link AssociateWorkspaceAgenticConnectorsCommand}.
 */
export interface AssociateWorkspaceAgenticConnectorsCommandOutput extends AssociateWorkspaceAgenticConnectorsResult, __MetadataBearer {}

/**
 * Associates agentic connectors with the specified WorkSpace. The operation ignores connectors that are already associated with the
 * WorkSpace. The connectors must be activated for your account. To activate a connector, call `UpdateAgenticConnectorActivationStatus`. A
 * WorkSpace can have up to 25 connectors. If the request would exceed this limit, the operation returns `ServiceQuotaExceededException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, AssociateWorkspaceAgenticConnectorsCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, AssociateWorkspaceAgenticConnectorsCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // AssociateWorkspaceAgenticConnectorsRequest
 *   WorkspaceId: "STRING_VALUE", // required
 *   AgenticConnectorIds: [ // WorkspaceAgenticConnectorIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new AssociateWorkspaceAgenticConnectorsCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param AssociateWorkspaceAgenticConnectorsCommandInput - {@link AssociateWorkspaceAgenticConnectorsCommandInput}
 * @returns {@link AssociateWorkspaceAgenticConnectorsCommandOutput}
 * @see {@link AssociateWorkspaceAgenticConnectorsCommandInput} for command's `input` shape.
 * @see {@link AssociateWorkspaceAgenticConnectorsCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The user is not authorized to access a resource.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of a resource, for example because a name is already in use or the resource is still in
 * use. Resolve the conflict, and then retry your request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource could not be found.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request would exceed a service quota. Request a quota increase or reduce the number of resources in your request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled. Retry the request with exponential backoff.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * Your request failed validation. Check the error message for the parameter that isn't valid.
 *
 * @throws {@link WorkSpacesServiceException}
 *
 * Base exception class for all service exceptions from WorkSpaces service.
 *
 * @example Example – Adding a connector to a WorkSpace
 * ```javascript
 * // The following example adds an activated connector to an agentic WorkSpace.
 * const input = {
 *   AgenticConnectorIds: [
 *     "wsacn-jira"
 *   ],
 *   WorkspaceId: "ws-dk1example1"
 * };
 * const command = new AssociateWorkspaceAgenticConnectorsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class AssociateWorkspaceAgenticConnectorsCommand extends command<AssociateWorkspaceAgenticConnectorsCommandInput, AssociateWorkspaceAgenticConnectorsCommandOutput>(
  _ep0,
  _mw0,
  "AssociateWorkspaceAgenticConnectors",
  AssociateWorkspaceAgenticConnectors$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateWorkspaceAgenticConnectorsRequest;
      output: {};
    };
    sdk: {
      input: AssociateWorkspaceAgenticConnectorsCommandInput;
      output: AssociateWorkspaceAgenticConnectorsCommandOutput;
    };
  };
}
