// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DisassociateCurationPolicyRequest, DisassociateCurationPolicyResponse } from "../models/models_0";
import { DisassociateCurationPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DisassociateCurationPolicyCommand}.
 */
export interface DisassociateCurationPolicyCommandInput extends DisassociateCurationPolicyRequest {}
/**
 * @public
 *
 * The output of {@link DisassociateCurationPolicyCommand}.
 */
export interface DisassociateCurationPolicyCommandOutput extends DisassociateCurationPolicyResponse, __MetadataBearer {}

/**
 * <p>Disassociates a curation policy from an agent context, so the agent context stops enforcing it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, DisassociateCurationPolicyCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, DisassociateCurationPolicyCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // DisassociateCurationPolicyRequest
 *   agentContextId: "STRING_VALUE", // required
 *   curationPolicyId: "STRING_VALUE", // required
 * };
 * const command = new DisassociateCurationPolicyCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DisassociateCurationPolicyCommandInput - {@link DisassociateCurationPolicyCommandInput}
 * @returns {@link DisassociateCurationPolicyCommandOutput}
 * @see {@link DisassociateCurationPolicyCommandInput} for command's `input` shape.
 * @see {@link DisassociateCurationPolicyCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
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
 * @example Disassociate a curation policy from an agent context
 * ```javascript
 * // The following example disassociates a curation policy from an agent context, so the agent context stops enforcing it.
 * const input = {
 *   agentContextId: "ac-a1b2c3d4e5f64a7b8c9d0e1f2a3b4c5d",
 *   curationPolicyId: "pol-3e7a9c1b5d2f4a6e8b0c2d4f6a8b1c3e"
 * };
 * const command = new DisassociateCurationPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DisassociateCurationPolicyCommand extends command<DisassociateCurationPolicyCommandInput, DisassociateCurationPolicyCommandOutput>(
  _ep0,
  _mw0,
  "DisassociateCurationPolicy",
  DisassociateCurationPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DisassociateCurationPolicyRequest;
      output: {};
    };
    sdk: {
      input: DisassociateCurationPolicyCommandInput;
      output: DisassociateCurationPolicyCommandOutput;
    };
  };
}
