// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AssociateWorkspaceModelsRequest, AssociateWorkspaceModelsResult } from "../models/models_0";
import { AssociateWorkspaceModels$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateWorkspaceModelsCommand}.
 */
export interface AssociateWorkspaceModelsCommandInput extends AssociateWorkspaceModelsRequest {}
/**
 * @public
 *
 * The output of {@link AssociateWorkspaceModelsCommand}.
 */
export interface AssociateWorkspaceModelsCommandOutput extends AssociateWorkspaceModelsResult, __MetadataBearer {}

/**
 * <p>Associates models with the specified WorkSpace. The models must be on your account's model list. The operation ignores models that are already associated with the WorkSpace. A WorkSpace can have up to 25 models. If the request would exceed this limit, the operation returns <code>ServiceQuotaExceededException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, AssociateWorkspaceModelsCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, AssociateWorkspaceModelsCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // AssociateWorkspaceModelsRequest
 *   WorkspaceId: "STRING_VALUE", // required
 *   ModelIds: [ // WorkspaceModelIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new AssociateWorkspaceModelsCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param AssociateWorkspaceModelsCommandInput - {@link AssociateWorkspaceModelsCommandInput}
 * @returns {@link AssociateWorkspaceModelsCommandOutput}
 * @see {@link AssociateWorkspaceModelsCommandInput} for command's `input` shape.
 * @see {@link AssociateWorkspaceModelsCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota. Request a quota increase or reduce the number of resources in your request.</p>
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
 * @example Example – Adding a model to a WorkSpace
 * ```javascript
 * // The following example adds a model to an agentic WorkSpace. The model must already be on your account's model list. To add it, call AssociateAccountModels.
 * const input = {
 *   ModelIds: [
 *     "anthropic.claude-opus-5-5"
 *   ],
 *   WorkspaceId: "ws-dk1example1"
 * };
 * const command = new AssociateWorkspaceModelsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class AssociateWorkspaceModelsCommand extends command<AssociateWorkspaceModelsCommandInput, AssociateWorkspaceModelsCommandOutput>(
  _ep0,
  _mw0,
  "AssociateWorkspaceModels",
  AssociateWorkspaceModels$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateWorkspaceModelsRequest;
      output: {};
    };
    sdk: {
      input: AssociateWorkspaceModelsCommandInput;
      output: AssociateWorkspaceModelsCommandOutput;
    };
  };
}
