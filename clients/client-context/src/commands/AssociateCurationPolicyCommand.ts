// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AssociateCurationPolicyRequest, AssociateCurationPolicyResponse } from "../models/models_0";
import { AssociateCurationPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateCurationPolicyCommand}.
 */
export interface AssociateCurationPolicyCommandInput extends AssociateCurationPolicyRequest {}
/**
 * @public
 *
 * The output of {@link AssociateCurationPolicyCommand}.
 */
export interface AssociateCurationPolicyCommandOutput extends AssociateCurationPolicyResponse, __MetadataBearer {}

/**
 * <p>Associates a curation policy with an agent context. The agent context enforces the policy's latest published version, including versions published later. Returns the association.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, AssociateCurationPolicyCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, AssociateCurationPolicyCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // AssociateCurationPolicyRequest
 *   agentContextId: "STRING_VALUE", // required
 *   curationPolicyId: "STRING_VALUE", // required
 * };
 * const command = new AssociateCurationPolicyCommand(input);
 * const response = await client.send(command);
 * // { // AssociateCurationPolicyResponse
 * //   agentContextId: "STRING_VALUE", // required
 * //   curationPolicyId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param AssociateCurationPolicyCommandInput - {@link AssociateCurationPolicyCommandInput}
 * @returns {@link AssociateCurationPolicyCommandOutput}
 * @see {@link AssociateCurationPolicyCommandInput} for command's `input` shape.
 * @see {@link AssociateCurationPolicyCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. Check the resource's current state before you retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource was not found. Check that the ID is correct and that the resource exists in your account and Region.</p>
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have sufficient access to perform this operation. Verify that you have permission to perform the operation on the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an internal error. Retry the request.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because it exceeded a request rate quota. Wait, then retry the request.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints of the operation. Correct the input before you retry the request.</p>
 *
 * @throws {@link ContextServiceException}
 * <p>Base exception class for all service exceptions from Context service.</p>
 *
 *
 * @example Associate a curation policy with an agent context
 * ```javascript
 * // The following example associates a curation policy with an agent context, which then enforces the policy's latest published version.
 * const input = {
 *   agentContextId: "ac-a1b2c3d4e5f64a7b8c9d0e1f2a3b4c5d",
 *   curationPolicyId: "pol-3e7a9c1b5d2f4a6e8b0c2d4f6a8b1c3e"
 * };
 * const command = new AssociateCurationPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   agentContextId: "ac-a1b2c3d4e5f64a7b8c9d0e1f2a3b4c5d",
 *   curationPolicyId: "pol-3e7a9c1b5d2f4a6e8b0c2d4f6a8b1c3e"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class AssociateCurationPolicyCommand extends command<AssociateCurationPolicyCommandInput, AssociateCurationPolicyCommandOutput>(
  _ep0,
  _mw0,
  "AssociateCurationPolicy",
  AssociateCurationPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateCurationPolicyRequest;
      output: AssociateCurationPolicyResponse;
    };
    sdk: {
      input: AssociateCurationPolicyCommandInput;
      output: AssociateCurationPolicyCommandOutput;
    };
  };
}
