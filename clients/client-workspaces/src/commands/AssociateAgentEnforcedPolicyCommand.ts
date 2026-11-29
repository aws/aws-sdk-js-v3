// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AssociateAgentEnforcedPolicyRequest, AssociateAgentEnforcedPolicyResult } from "../models/models_0";
import { AssociateAgentEnforcedPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateAgentEnforcedPolicyCommand}.
 */
export interface AssociateAgentEnforcedPolicyCommandInput extends AssociateAgentEnforcedPolicyRequest {}
/**
 * @public
 *
 * The output of {@link AssociateAgentEnforcedPolicyCommand}.
 */
export interface AssociateAgentEnforcedPolicyCommandOutput extends AssociateAgentEnforcedPolicyResult, __MetadataBearer {}

/**
 * <p>Associates an agent-enforced policy with the specified WorkSpace, replacing its current agent-enforced policy. If the WorkSpace can't apply the policy, the policy stays associated and the operation returns <code>PolicyApplyFailedException</code>. If the WorkSpace is in a state that doesn't allow the change, the policy is being deleted, or another request changed the WorkSpace's agent-enforced policy at the same time, the operation returns <code>ConflictException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, AssociateAgentEnforcedPolicyCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, AssociateAgentEnforcedPolicyCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // AssociateAgentEnforcedPolicyRequest
 *   WorkspaceId: "STRING_VALUE", // required
 *   PolicyId: "STRING_VALUE", // required
 * };
 * const command = new AssociateAgentEnforcedPolicyCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param AssociateAgentEnforcedPolicyCommandInput - {@link AssociateAgentEnforcedPolicyCommandInput}
 * @returns {@link AssociateAgentEnforcedPolicyCommandOutput}
 * @see {@link AssociateAgentEnforcedPolicyCommandInput} for command's `input` shape.
 * @see {@link AssociateAgentEnforcedPolicyCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of a resource, for example because a name is already in use or the resource is still in use. Resolve the conflict, and then retry your request.</p>
 *
 * @throws {@link PolicyApplyFailedException} (client fault)
 *  <p>The service associated the enforced policy, but it couldn't apply it: the WorkSpace or its agent rejected it, or the service couldn't deliver it to the WorkSpace. Don't retry. Fix the policy and associate it again. To see why, call <code>GetAgenticWorkspaceConfiguration</code>.</p>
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
 * @example Example – Applying an agent-enforced policy to a WorkSpace
 * ```javascript
 * // The following example applies an agent-enforced policy to a WorkSpace.
 * const input = {
 *   PolicyId: "wsae-a1b2c3d4",
 *   WorkspaceId: "ws-dk1example1"
 * };
 * const command = new AssociateAgentEnforcedPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class AssociateAgentEnforcedPolicyCommand extends command<AssociateAgentEnforcedPolicyCommandInput, AssociateAgentEnforcedPolicyCommandOutput>(
  _ep0,
  _mw0,
  "AssociateAgentEnforcedPolicy",
  AssociateAgentEnforcedPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateAgentEnforcedPolicyRequest;
      output: {};
    };
    sdk: {
      input: AssociateAgentEnforcedPolicyCommandInput;
      output: AssociateAgentEnforcedPolicyCommandOutput;
    };
  };
}
