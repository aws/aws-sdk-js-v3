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
 * Cancels an ontology induction that is still `INDUCING`. The induction's status changes to `CANCELLED`, and no ontology is created.
 *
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
