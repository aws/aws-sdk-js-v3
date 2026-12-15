// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteCurationPolicyRequest, DeleteCurationPolicyResponse } from "../models/models_0";
import { DeleteCurationPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteCurationPolicyCommand}.
 */
export interface DeleteCurationPolicyCommandInput extends DeleteCurationPolicyRequest {}
/**
 * @public
 *
 * The output of {@link DeleteCurationPolicyCommand}.
 */
export interface DeleteCurationPolicyCommandOutput extends DeleteCurationPolicyResponse, __MetadataBearer {}

/**
 * Deletes a curation policy. While the policy is associated with any agent context, the request fails with `ConflictException`.
 * Disassociate it with DisassociateCurationPolicy first. You can't delete a default policy that AWS Context created in your account: the
 * request fails with `ConflictException`. Disassociate it instead. After the delete, GetCurationPolicy returns the policy with status
 * `DELETED`, and ListCurationPolicies doesn't return it. Deleting a policy that is already deleted succeeds.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, DeleteCurationPolicyCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, DeleteCurationPolicyCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // DeleteCurationPolicyRequest
 *   curationPolicyId: "STRING_VALUE", // required
 * };
 * const command = new DeleteCurationPolicyCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteCurationPolicyCommandInput - {@link DeleteCurationPolicyCommandInput}
 * @returns {@link DeleteCurationPolicyCommandOutput}
 * @see {@link DeleteCurationPolicyCommandInput} for command's `input` shape.
 * @see {@link DeleteCurationPolicyCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource. Check the resource's current state before you retry the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource was not found. Check that the ID is correct and that the resource exists in your account and Region.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have sufficient access to perform this operation. Verify that you have permission to perform the operation on the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request failed because of an internal error. Retry the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because it exceeded a request rate quota. Wait, then retry the request.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input fails to satisfy the constraints of the operation. Correct the input before you retry the request.
 *
 * @throws {@link ContextServiceException}
 *
 * Base exception class for all service exceptions from Context service.
 *
 * @example Delete a curation policy
 * ```javascript
 * // The following example deletes a curation policy that isn't associated with any agent context.
 * const input = {
 *   curationPolicyId: "pol-9b2d4f6a8c0e4b1d3f5a7c9e1b3d5f7a"
 * };
 * const command = new DeleteCurationPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @example Delete a curation policy that is still associated with an agent context, which fails with ConflictException
 * ```javascript
 * // The following example fails because the curation policy is still associated with an agent context; disassociate it with DisassociateCurationPolicy first.
 * const input = {
 *   curationPolicyId: "pol-3e7a9c1b5d2f4a6e8b0c2d4f6a8b1c3e"
 * };
 * const command = new DeleteCurationPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteCurationPolicyCommand extends command<DeleteCurationPolicyCommandInput, DeleteCurationPolicyCommandOutput>(
  _ep0,
  _mw0,
  "DeleteCurationPolicy",
  DeleteCurationPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteCurationPolicyRequest;
      output: {};
    };
    sdk: {
      input: DeleteCurationPolicyCommandInput;
      output: DeleteCurationPolicyCommandOutput;
    };
  };
}
