// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  AssociateWorkspaceAgenticContextsRequest,
  AssociateWorkspaceAgenticContextsResult,
} from "../models/models_0";
import { AssociateWorkspaceAgenticContexts$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateWorkspaceAgenticContextsCommand}.
 */
export interface AssociateWorkspaceAgenticContextsCommandInput extends AssociateWorkspaceAgenticContextsRequest {}
/**
 * @public
 *
 * The output of {@link AssociateWorkspaceAgenticContextsCommand}.
 */
export interface AssociateWorkspaceAgenticContextsCommandOutput extends AssociateWorkspaceAgenticContextsResult, __MetadataBearer {}

/**
 * Associates agentic contexts with the specified WorkSpace. The operation ignores contexts that are already associated with the
 * WorkSpace. A WorkSpace can have up to 50 contexts. If the request would exceed this limit, the operation returns
 * `ServiceQuotaExceededException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, AssociateWorkspaceAgenticContextsCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, AssociateWorkspaceAgenticContextsCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // AssociateWorkspaceAgenticContextsRequest
 *   WorkspaceId: "STRING_VALUE", // required
 *   AgenticContextIds: [ // WorkspaceAgenticContextIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new AssociateWorkspaceAgenticContextsCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param AssociateWorkspaceAgenticContextsCommandInput - {@link AssociateWorkspaceAgenticContextsCommandInput}
 * @returns {@link AssociateWorkspaceAgenticContextsCommandOutput}
 * @see {@link AssociateWorkspaceAgenticContextsCommandInput} for command's `input` shape.
 * @see {@link AssociateWorkspaceAgenticContextsCommandOutput} for command's `response` shape.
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
 * @example Example – Adding a context to a WorkSpace
 * ```javascript
 * // The following example adds a context to an agentic WorkSpace.
 * const input = {
 *   AgenticContextIds: [
 *     "wsactx-e5f6g7h8"
 *   ],
 *   WorkspaceId: "ws-dk1example1"
 * };
 * const command = new AssociateWorkspaceAgenticContextsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class AssociateWorkspaceAgenticContextsCommand extends command<AssociateWorkspaceAgenticContextsCommandInput, AssociateWorkspaceAgenticContextsCommandOutput>(
  _ep0,
  _mw0,
  "AssociateWorkspaceAgenticContexts",
  AssociateWorkspaceAgenticContexts$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateWorkspaceAgenticContextsRequest;
      output: {};
    };
    sdk: {
      input: AssociateWorkspaceAgenticContextsCommandInput;
      output: AssociateWorkspaceAgenticContextsCommandOutput;
    };
  };
}
