// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteOntologyRequest, DeleteOntologyResponse } from "../models/models_0";
import { DeleteOntology$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteOntologyCommand}.
 */
export interface DeleteOntologyCommandInput extends DeleteOntologyRequest {}
/**
 * @public
 *
 * The output of {@link DeleteOntologyCommand}.
 */
export interface DeleteOntologyCommandOutput extends DeleteOntologyResponse, __MetadataBearer {}

/**
 * Deletes an ontology that you own and all of its versions. You can't delete an AWS managed ontology. While an agent context maps the
 * ontology, the request fails with `ConflictException`. Remove the ontology from the agent context's connection mappings with
 * UpdateAgentContext first. If an agent context mapped the ontology in the last 5 minutes, the request also fails with
 * `ConflictException`, and you can retry later. A `DRAFT` ontology that an induction created is deleted together with its induction.
 * Deleting an ontology that is already deleted succeeds. AWS Context never reuses the ID of a deleted ontology.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, DeleteOntologyCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, DeleteOntologyCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // DeleteOntologyRequest
 *   ontologyId: "STRING_VALUE", // required
 * };
 * const command = new DeleteOntologyCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteOntologyCommandInput - {@link DeleteOntologyCommandInput}
 * @returns {@link DeleteOntologyCommandOutput}
 * @see {@link DeleteOntologyCommandInput} for command's `input` shape.
 * @see {@link DeleteOntologyCommandOutput} for command's `response` shape.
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
 * @example Delete an ontology
 * ```javascript
 * // The following example deletes an ontology and all of its versions.
 * const input = {
 *   ontologyId: "ont-7d3e9a1c5b2f4e8a9c0d1e2f3a4b5c6d"
 * };
 * const command = new DeleteOntologyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @example Delete an ontology that an agent context maps, which fails with ConflictException
 * ```javascript
 * // The following example fails with ConflictException because an agent context still maps the ontology; remove the ontology from the agent context's connection mappings with UpdateAgentContext, then retry.
 * const input = {
 *   ontologyId: "ont-7d3e9a1c5b2f4e8a9c0d1e2f3a4b5c6d"
 * };
 * const command = new DeleteOntologyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteOntologyCommand extends command<DeleteOntologyCommandInput, DeleteOntologyCommandOutput>(
  _ep0,
  _mw0,
  "DeleteOntology",
  DeleteOntology$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteOntologyRequest;
      output: {};
    };
    sdk: {
      input: DeleteOntologyCommandInput;
      output: DeleteOntologyCommandOutput;
    };
  };
}
