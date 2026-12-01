// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteOntologyInductionRequest, DeleteOntologyInductionResponse } from "../models/models_0";
import { DeleteOntologyInduction$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteOntologyInductionCommand}.
 */
export interface DeleteOntologyInductionCommandInput extends DeleteOntologyInductionRequest {}
/**
 * @public
 *
 * The output of {@link DeleteOntologyInductionCommand}.
 */
export interface DeleteOntologyInductionCommandOutput extends DeleteOntologyInductionResponse, __MetadataBearer {}

/**
 * <p>Deletes an ontology induction. You can delete a <code>FAILED</code> or <code>CANCELLED</code> induction, or one whose ontology is <code>PUBLISHED</code> or was deleted after it was published. While the induction is <code>INDUCING</code>, or while its ontology is still a <code>DRAFT</code>, the request fails with <code>ConflictException</code>. To stop a running induction, call CancelOntologyInduction first. To delete a draft ontology and its induction together, call DeleteOntology. Deleting an induction doesn't change its published ontology.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, DeleteOntologyInductionCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, DeleteOntologyInductionCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // DeleteOntologyInductionRequest
 *   ontologyInductionId: "STRING_VALUE", // required
 * };
 * const command = new DeleteOntologyInductionCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteOntologyInductionCommandInput - {@link DeleteOntologyInductionCommandInput}
 * @returns {@link DeleteOntologyInductionCommandOutput}
 * @see {@link DeleteOntologyInductionCommandInput} for command's `input` shape.
 * @see {@link DeleteOntologyInductionCommandOutput} for command's `response` shape.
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
 * @example Delete an ontology induction
 * ```javascript
 * // The following example deletes a CANCELLED ontology induction.
 * const input = {
 *   ontologyInductionId: "oi-9e8d7c6b5a4f4e3d8c2b1a0f9e8d7c6b"
 * };
 * const command = new DeleteOntologyInductionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @example Delete an ontology induction whose ontology is a draft, which fails with ConflictException
 * ```javascript
 * // The following example fails with ConflictException because the induction's ontology is still a DRAFT; to delete the draft ontology and its induction together, call DeleteOntology.
 * const input = {
 *   ontologyInductionId: "oi-4f2a9c7e1b3d4e6f8a0b2c4d6e8f0a1b"
 * };
 * const command = new DeleteOntologyInductionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteOntologyInductionCommand extends command<DeleteOntologyInductionCommandInput, DeleteOntologyInductionCommandOutput>(
  _ep0,
  _mw0,
  "DeleteOntologyInduction",
  DeleteOntologyInduction$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteOntologyInductionRequest;
      output: {};
    };
    sdk: {
      input: DeleteOntologyInductionCommandInput;
      output: DeleteOntologyInductionCommandOutput;
    };
  };
}
