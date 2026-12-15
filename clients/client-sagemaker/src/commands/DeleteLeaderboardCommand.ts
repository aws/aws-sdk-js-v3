// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteLeaderboardRequest, DeleteLeaderboardResponse } from "../models/models_2";
import { DeleteLeaderboard$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteLeaderboardCommand}.
 */
export interface DeleteLeaderboardCommandInput extends DeleteLeaderboardRequest {}
/**
 * @public
 *
 * The output of {@link DeleteLeaderboardCommand}.
 */
export interface DeleteLeaderboardCommandOutput extends DeleteLeaderboardResponse, __MetadataBearer {}

/**
 * Deletes a leaderboard and its tags.
 *
 * You can't delete a leaderboard that has candidates. Delete its candidates first with `DeleteCandidate`. If the leaderboard still has
 * candidates, `DeleteLeaderboard` returns a `ConflictException` error.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, DeleteLeaderboardCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, DeleteLeaderboardCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // DeleteLeaderboardRequest
 *   Arn: "STRING_VALUE", // required
 * };
 * const command = new DeleteLeaderboardCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteLeaderboardCommandInput - {@link DeleteLeaderboardCommandInput}
 * @returns {@link DeleteLeaderboardCommandOutput}
 * @see {@link DeleteLeaderboardCommandInput} for command's `input` shape.
 * @see {@link DeleteLeaderboardCommandOutput} for command's `response` shape.
 * @see {@link SageMakerClientResolvedConfig | config} for SageMakerClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * There was a conflict when you attempted to modify a SageMaker entity such as an `Experiment` or `Artifact`.
 *
 * @throws {@link ResourceNotFound} (client fault)
 *
 * Resource being access is not found.
 *
 * @throws {@link SageMakerServiceException}
 *
 * Base exception class for all service exceptions from SageMaker service.
 *
 * @public
 */
export class DeleteLeaderboardCommand extends command<DeleteLeaderboardCommandInput, DeleteLeaderboardCommandOutput>(
  _ep0,
  _mw0,
  "DeleteLeaderboard",
  DeleteLeaderboard$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteLeaderboardRequest;
      output: {};
    };
    sdk: {
      input: DeleteLeaderboardCommandInput;
      output: DeleteLeaderboardCommandOutput;
    };
  };
}
