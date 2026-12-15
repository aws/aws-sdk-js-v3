// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  AssociateWorkspaceEnforcedPolicyRequest,
  AssociateWorkspaceEnforcedPolicyResult,
} from "../models/models_0";
import { AssociateWorkspaceEnforcedPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateWorkspaceEnforcedPolicyCommand}.
 */
export interface AssociateWorkspaceEnforcedPolicyCommandInput extends AssociateWorkspaceEnforcedPolicyRequest {}
/**
 * @public
 *
 * The output of {@link AssociateWorkspaceEnforcedPolicyCommand}.
 */
export interface AssociateWorkspaceEnforcedPolicyCommandOutput extends AssociateWorkspaceEnforcedPolicyResult, __MetadataBearer {}

/**
 * Associates a WorkSpace-enforced policy with the specified WorkSpace, replacing its current WorkSpace-enforced policy. If the WorkSpace
 * can't apply the policy, the policy stays associated and the operation returns `PolicyApplyFailedException`. If the WorkSpace is in a
 * state that doesn't allow the change, the policy is being deleted, or another request changed the WorkSpace's WorkSpace-enforced policy
 * at the same time, the operation returns `ConflictException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, AssociateWorkspaceEnforcedPolicyCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, AssociateWorkspaceEnforcedPolicyCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // AssociateWorkspaceEnforcedPolicyRequest
 *   WorkspaceId: "STRING_VALUE", // required
 *   PolicyId: "STRING_VALUE", // required
 * };
 * const command = new AssociateWorkspaceEnforcedPolicyCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param AssociateWorkspaceEnforcedPolicyCommandInput - {@link AssociateWorkspaceEnforcedPolicyCommandInput}
 * @returns {@link AssociateWorkspaceEnforcedPolicyCommandOutput}
 * @see {@link AssociateWorkspaceEnforcedPolicyCommandInput} for command's `input` shape.
 * @see {@link AssociateWorkspaceEnforcedPolicyCommandOutput} for command's `response` shape.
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
 * @throws {@link PolicyApplyFailedException} (client fault)
 *
 * The service associated the enforced policy, but it couldn't apply it: the WorkSpace or its agent rejected it, or the service couldn't
 * deliver it to the WorkSpace. Don't retry. Fix the policy and associate it again. To see why, call `GetAgenticWorkspaceConfiguration`.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource could not be found.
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
 * @example Example – Applying a WorkSpace-enforced policy to a WorkSpace
 * ```javascript
 * // The following example applies a WorkSpace-enforced policy to a WorkSpace.
 * const input = {
 *   PolicyId: "wsep-a1b2c3d4",
 *   WorkspaceId: "ws-dk1example1"
 * };
 * const command = new AssociateWorkspaceEnforcedPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class AssociateWorkspaceEnforcedPolicyCommand extends command<AssociateWorkspaceEnforcedPolicyCommandInput, AssociateWorkspaceEnforcedPolicyCommandOutput>(
  _ep0,
  _mw0,
  "AssociateWorkspaceEnforcedPolicy",
  AssociateWorkspaceEnforcedPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateWorkspaceEnforcedPolicyRequest;
      output: {};
    };
    sdk: {
      input: AssociateWorkspaceEnforcedPolicyCommandInput;
      output: AssociateWorkspaceEnforcedPolicyCommandOutput;
    };
  };
}
