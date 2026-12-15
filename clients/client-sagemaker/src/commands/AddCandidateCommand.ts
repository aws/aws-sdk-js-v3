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
 * Adds a candidate and its evaluation metrics to a leaderboard, or adds evaluation metrics to an existing candidate.
 *
 * The candidate configuration (`CandidateConfig`) identifies the candidate. SageMaker derives the `CandidateId` from the configuration,
 * so the same configuration always produces the same `CandidateId` on a leaderboard. The display name and labels aren't part of the
 * identity.
 *
 * If a candidate with the same configuration already exists on the leaderboard, `AddCandidate` updates it as follows:
 *
 * - Adds the evaluation metrics in the request to the candidate's existing metrics.
 * - Replaces the candidate's labels if you specify `Labels`. If you don't specify `Labels`, the existing labels are kept.
 * - Keeps the existing display name. `DisplayName` takes effect only when the candidate is created.
 *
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
 *
 * There was a conflict when you attempted to modify a SageMaker entity such as an `Experiment` or `Artifact`.
 *
 * @throws {@link ResourceLimitExceeded} (client fault)
 *
 * You have exceeded an SageMaker resource limit. For example, you might have too many training jobs created.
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
