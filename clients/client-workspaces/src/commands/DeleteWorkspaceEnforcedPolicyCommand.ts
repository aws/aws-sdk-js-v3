// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteWorkspaceEnforcedPolicyRequest, DeleteWorkspaceEnforcedPolicyResult } from "../models/models_0";
import { DeleteWorkspaceEnforcedPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteWorkspaceEnforcedPolicyCommand}.
 */
export interface DeleteWorkspaceEnforcedPolicyCommandInput extends DeleteWorkspaceEnforcedPolicyRequest {}
/**
 * @public
 *
 * The output of {@link DeleteWorkspaceEnforcedPolicyCommand}.
 */
export interface DeleteWorkspaceEnforcedPolicyCommandOutput extends DeleteWorkspaceEnforcedPolicyResult, __MetadataBearer {}

/**
 * <p>Deletes a WorkSpace-enforced policy that you created. You can't undo this action. You can't delete a policy that Amazon owns. If you try, the operation returns <code>ValidationException</code>. You can't delete a policy that a persona configuration or a WorkSpace uses. If you try, the operation returns <code>ConflictException</code>, and its <code>ResourceId</code> identifies a persona configuration or WorkSpace that uses the policy.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, DeleteWorkspaceEnforcedPolicyCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, DeleteWorkspaceEnforcedPolicyCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // DeleteWorkspaceEnforcedPolicyRequest
 *   PolicyId: "STRING_VALUE", // required
 * };
 * const command = new DeleteWorkspaceEnforcedPolicyCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteWorkspaceEnforcedPolicyCommandInput - {@link DeleteWorkspaceEnforcedPolicyCommandInput}
 * @returns {@link DeleteWorkspaceEnforcedPolicyCommandOutput}
 * @see {@link DeleteWorkspaceEnforcedPolicyCommandInput} for command's `input` shape.
 * @see {@link DeleteWorkspaceEnforcedPolicyCommandOutput} for command's `response` shape.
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
 * @example Example – Deleting a WorkSpace-enforced policy
 * ```javascript
 * // The following example deletes a WorkSpace-enforced policy.
 * const input = {
 *   PolicyId: "wsep-a1b2c3d4"
 * };
 * const command = new DeleteWorkspaceEnforcedPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteWorkspaceEnforcedPolicyCommand extends command<DeleteWorkspaceEnforcedPolicyCommandInput, DeleteWorkspaceEnforcedPolicyCommandOutput>(
  _ep0,
  _mw0,
  "DeleteWorkspaceEnforcedPolicy",
  DeleteWorkspaceEnforcedPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteWorkspaceEnforcedPolicyRequest;
      output: {};
    };
    sdk: {
      input: DeleteWorkspaceEnforcedPolicyCommandInput;
      output: DeleteWorkspaceEnforcedPolicyCommandOutput;
    };
  };
}
