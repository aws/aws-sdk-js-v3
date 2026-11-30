// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListCandidatesRequest, ListCandidatesResponse } from "../models/models_4";
import { ListCandidates$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListCandidatesCommand}.
 */
export interface ListCandidatesCommandInput extends ListCandidatesRequest {}
/**
 * @public
 *
 * The output of {@link ListCandidatesCommand}.
 */
export interface ListCandidatesCommandOutput extends ListCandidatesResponse, __MetadataBearer {}

/**
 * <p>Lists the candidates on a leaderboard. You can filter the candidates by dataset or by evaluation criteria, and sort them by creation time or by a metric.</p> <p>For each evaluation criterion, <code>ListCandidates</code> returns the metrics from the candidate's most recent evaluation run. To get all of a candidate's evaluation metrics, use <code>GetCandidate</code>.</p> <p>Changes that you make with <code>AddCandidate</code> or <code>DeleteCandidate</code> can take a short time to appear in <code>ListCandidates</code> results.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, ListCandidatesCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, ListCandidatesCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // ListCandidatesRequest
 *   LeaderboardArn: "STRING_VALUE", // required
 *   Filters: { // LeaderboardCandidateFilters
 *     DatasetArn: "STRING_VALUE",
 *     EvalCriteriaArn: "STRING_VALUE",
 *   },
 *   SortBy: "CREATION_TIME" || "METRIC",
 *   SortMetric: { // LeaderboardSortMetric
 *     CriterionName: "STRING_VALUE", // required
 *     MetricName: "STRING_VALUE", // required
 *   },
 *   SortOrder: "ASCENDING" || "DESCENDING",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListCandidatesCommand(input);
 * const response = await client.send(command);
 * // { // ListCandidatesResponse
 * //   Items: [ // LeaderboardCandidateSummaryList
 * //     { // LeaderboardCandidateSummary
 * //       CandidateId: "STRING_VALUE",
 * //       DisplayName: "STRING_VALUE",
 * //       Labels: { // LeaderboardLabelMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //       CandidateConfig: { // LeaderboardCandidateConfig
 * //         CustomerModelConfig: { // LeaderboardCustomerModelConfig
 * //           ModelRef: "STRING_VALUE", // required
 * //           DatasetArn: "STRING_VALUE",
 * //           EvalCriteriaArn: "STRING_VALUE", // required
 * //           PromptTemplateArn: "STRING_VALUE",
 * //           Dimensions: [ // LeaderboardCandidateDimensionList
 * //             { // LeaderboardCandidateDimension
 * //               Key: "STRING_VALUE", // required
 * //               Value: "STRING_VALUE", // required
 * //             },
 * //           ],
 * //         },
 * //       },
 * //       EvaluationResults: [ // LeaderboardCandidateEvaluationResultList
 * //         { // LeaderboardCandidateEvaluationResult
 * //           CriterionName: "STRING_VALUE",
 * //           Metrics: { // LeaderboardMetricMap
 * //             "<keys>": Number("double"),
 * //           },
 * //           SourceId: "STRING_VALUE",
 * //           RecordedAt: new Date("TIMESTAMP"),
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListCandidatesCommandInput - {@link ListCandidatesCommandInput}
 * @returns {@link ListCandidatesCommandOutput}
 * @see {@link ListCandidatesCommandInput} for command's `input` shape.
 * @see {@link ListCandidatesCommandOutput} for command's `response` shape.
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
export class ListCandidatesCommand extends command<ListCandidatesCommandInput, ListCandidatesCommandOutput>(
  _ep0,
  _mw0,
  "ListCandidates",
  ListCandidates$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListCandidatesRequest;
      output: ListCandidatesResponse;
    };
    sdk: {
      input: ListCandidatesCommandInput;
      output: ListCandidatesCommandOutput;
    };
  };
}
