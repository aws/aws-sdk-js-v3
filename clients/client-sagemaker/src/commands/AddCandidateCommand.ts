// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AddCandidateRequest, AddCandidateResponse } from "../models/models_0";
import { AddCandidate$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AddCandidateCommand}.
 */
export interface AddCandidateCommandInput extends AddCandidateRequest {}
/**
 * @public
 *
 * The output of {@link AddCandidateCommand}.
 */
export interface AddCandidateCommandOutput extends AddCandidateResponse, __MetadataBearer {}

/**
 * <p>Adds a candidate and its evaluation metrics to a leaderboard, or adds evaluation metrics to an existing candidate.</p> <p>The candidate configuration (<code>CandidateConfig</code>) identifies the candidate. SageMaker derives the <code>CandidateId</code> from the configuration, so the same configuration always produces the same <code>CandidateId</code> on a leaderboard. The display name and labels aren't part of the identity.</p> <p>If a candidate with the same configuration already exists on the leaderboard, <code>AddCandidate</code> updates it as follows:</p> <ul> <li> <p>Adds the evaluation metrics in the request to the candidate's existing metrics.</p> </li> <li> <p>Replaces the candidate's labels if you specify <code>Labels</code>. If you don't specify <code>Labels</code>, the existing labels are kept.</p> </li> <li> <p>Keeps the existing display name. <code>DisplayName</code> takes effect only when the candidate is created.</p> </li> </ul>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, AddCandidateCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, AddCandidateCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // AddCandidateRequest
 *   LeaderboardArn: "STRING_VALUE", // required
 *   DisplayName: "STRING_VALUE",
 *   Labels: { // LeaderboardLabelMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   CandidateConfig: { // LeaderboardCandidateConfig
 *     CustomerModelConfig: { // LeaderboardCustomerModelConfig
 *       ModelRef: "STRING_VALUE", // required
 *       DatasetArn: "STRING_VALUE",
 *       EvalCriteriaArn: "STRING_VALUE", // required
 *       PromptTemplateArn: "STRING_VALUE",
 *       Dimensions: [ // LeaderboardCandidateDimensionList
 *         { // LeaderboardCandidateDimension
 *           Key: "STRING_VALUE", // required
 *           Value: "STRING_VALUE", // required
 *         },
 *       ],
 *     },
 *   },
 *   EvaluationResults: [ // LeaderboardEvaluationResultList // required
 *     { // LeaderboardEvaluationResult
 *       CriterionName: "STRING_VALUE", // required
 *       Metrics: { // LeaderboardMetricMap // required
 *         "<keys>": Number("double"),
 *       },
 *       Producer: "MLFLOW" || "EXTERNAL",
 *       SourceId: "STRING_VALUE",
 *       SourceUrl: "STRING_VALUE",
 *       References: { // LeaderboardReferenceMap
 *         "<keys>": "STRING_VALUE",
 *       },
 *       RecordedAt: new Date("TIMESTAMP"), // required
 *       IngestedAt: new Date("TIMESTAMP"),
 *     },
 *   ],
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new AddCandidateCommand(input);
 * const response = await client.send(command);
 * // { // AddCandidateResponse
 * //   CandidateId: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param AddCandidateCommandInput - {@link AddCandidateCommandInput}
 * @returns {@link AddCandidateCommandOutput}
 * @see {@link AddCandidateCommandInput} for command's `input` shape.
 * @see {@link AddCandidateCommandOutput} for command's `response` shape.
 * @see {@link SageMakerClientResolvedConfig | config} for SageMakerClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>There was a conflict when you attempted to modify a SageMaker entity such as an <code>Experiment</code> or <code>Artifact</code>.</p>
 *
 * @throws {@link ResourceLimitExceeded} (client fault)
 *  <p> You have exceeded an SageMaker resource limit. For example, you might have too many training jobs created. </p>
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
export class AddCandidateCommand extends command<AddCandidateCommandInput, AddCandidateCommandOutput>(
  _ep0,
  _mw0,
  "AddCandidate",
  AddCandidate$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AddCandidateRequest;
      output: AddCandidateResponse;
    };
    sdk: {
      input: AddCandidateCommandInput;
      output: AddCandidateCommandOutput;
    };
  };
}
