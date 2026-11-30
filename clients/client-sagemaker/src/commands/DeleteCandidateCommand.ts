// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteCandidateRequest, DeleteCandidateResponse } from "../models/models_2";
import { DeleteCandidate$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteCandidateCommand}.
 */
export interface DeleteCandidateCommandInput extends DeleteCandidateRequest {}
/**
 * @public
 *
 * The output of {@link DeleteCandidateCommand}.
 */
export interface DeleteCandidateCommandOutput extends DeleteCandidateResponse, __MetadataBearer {}

/**
 * <p>Deletes a candidate and all of its evaluation metrics from a leaderboard.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, DeleteCandidateCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, DeleteCandidateCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // DeleteCandidateRequest
 *   LeaderboardArn: "STRING_VALUE", // required
 *   CandidateId: "STRING_VALUE", // required
 * };
 * const command = new DeleteCandidateCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteCandidateCommandInput - {@link DeleteCandidateCommandInput}
 * @returns {@link DeleteCandidateCommandOutput}
 * @see {@link DeleteCandidateCommandInput} for command's `input` shape.
 * @see {@link DeleteCandidateCommandOutput} for command's `response` shape.
 * @see {@link SageMakerClientResolvedConfig | config} for SageMakerClient's `config` shape.
 *
 * @throws {@link ResourceNotFound} (client fault)
 *  <p>Resource being access is not found.</p>
 *
 * @throws {@link SageMakerServiceException}
 * <p>Base exception class for all service exceptions from SageMaker service.</p>
 *
 *
 * @public
 */
export class DeleteCandidateCommand extends command<DeleteCandidateCommandInput, DeleteCandidateCommandOutput>(
  _ep0,
  _mw0,
  "DeleteCandidate",
  DeleteCandidate$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteCandidateRequest;
      output: {};
    };
    sdk: {
      input: DeleteCandidateCommandInput;
      output: DeleteCandidateCommandOutput;
    };
  };
}
