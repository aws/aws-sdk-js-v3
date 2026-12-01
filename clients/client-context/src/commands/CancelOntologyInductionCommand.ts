// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CancelOntologyInductionRequest, CancelOntologyInductionResponse } from "../models/models_0";
import { CancelOntologyInduction$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CancelOntologyInductionCommand}.
 */
export interface CancelOntologyInductionCommandInput extends CancelOntologyInductionRequest {}
/**
 * @public
 *
 * The output of {@link CancelOntologyInductionCommand}.
 */
export interface CancelOntologyInductionCommandOutput extends CancelOntologyInductionResponse, __MetadataBearer {}

/**
 * <p>Cancels an ontology induction that is still <code>INDUCING</code>. The induction's status changes to <code>CANCELLED</code>, and no ontology is created.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, CancelOntologyInductionCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, CancelOntologyInductionCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // CancelOntologyInductionRequest
 *   ontologyInductionId: "STRING_VALUE", // required
 * };
 * const command = new CancelOntologyInductionCommand(input);
 * const response = await client.send(command);
 * // { // CancelOntologyInductionResponse
 * //   id: "STRING_VALUE", // required
 * //   arn: "STRING_VALUE", // required
 * //   status: "INDUCING" || "DRAFT" || "FAILED" || "CANCELLED", // required
 * // };
 *
 * ```
 *
 * @param CancelOntologyInductionCommandInput - {@link CancelOntologyInductionCommandInput}
 * @returns {@link CancelOntologyInductionCommandOutput}
 * @see {@link CancelOntologyInductionCommandInput} for command's `input` shape.
 * @see {@link CancelOntologyInductionCommandOutput} for command's `response` shape.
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
 * @example Cancel an ontology induction
 * ```javascript
 * // The following example cancels an ontology induction that is still INDUCING, so no ontology is created.
 * const input = {
 *   ontologyInductionId: "oi-9e8d7c6b5a4f4e3d8c2b1a0f9e8d7c6b"
 * };
 * const command = new CancelOntologyInductionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   arn: "arn:aws:context:us-east-1:111122223333:ontology-induction/oi-9e8d7c6b5a4f4e3d8c2b1a0f9e8d7c6b",
 *   id: "oi-9e8d7c6b5a4f4e3d8c2b1a0f9e8d7c6b",
 *   status: "CANCELLED"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CancelOntologyInductionCommand extends command<CancelOntologyInductionCommandInput, CancelOntologyInductionCommandOutput>(
  _ep0,
  _mw0,
  "CancelOntologyInduction",
  CancelOntologyInduction$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CancelOntologyInductionRequest;
      output: CancelOntologyInductionResponse;
    };
    sdk: {
      input: CancelOntologyInductionCommandInput;
      output: CancelOntologyInductionCommandOutput;
    };
  };
}
