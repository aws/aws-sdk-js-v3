// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetCandidateRequest } from "../models/models_3";
import type { GetCandidateResponse } from "../models/models_4";
import { GetCandidate$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetCandidateCommand}.
 */
export interface GetCandidateCommandInput extends GetCandidateRequest {}
/**
 * @public
 *
 * The output of {@link GetCandidateCommand}.
 */
export interface GetCandidateCommandOutput extends GetCandidateResponse, __MetadataBearer {}

/**
 * <p>Returns information about a candidate on a leaderboard, including all of its evaluation metrics.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, GetCandidateCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, GetCandidateCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // GetCandidateRequest
 *   LeaderboardArn: "STRING_VALUE", // required
 *   CandidateId: "STRING_VALUE", // required
 * };
 * const command = new GetCandidateCommand(input);
 * const response = await client.send(command);
 * // { // GetCandidateResponse
 * //   CandidateId: "STRING_VALUE",
 * //   LeaderboardArn: "STRING_VALUE",
 * //   DisplayName: "STRING_VALUE",
 * //   Labels: { // LeaderboardLabelMap
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * //   CandidateConfig: { // LeaderboardCandidateConfig
 * //     CustomerModelConfig: { // LeaderboardCustomerModelConfig
 * //       ModelRef: "STRING_VALUE", // required
 * //       DatasetArn: "STRING_VALUE",
 * //       EvalCriteriaArn: "STRING_VALUE", // required
 * //       PromptTemplateArn: "STRING_VALUE",
 * //       Dimensions: [ // LeaderboardCandidateDimensionList
 * //         { // LeaderboardCandidateDimension
 * //           Key: "STRING_VALUE", // required
 * //           Value: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //   },
 * //   EvaluationResults: [ // LeaderboardEvaluationResultList
 * //     { // LeaderboardEvaluationResult
 * //       CriterionName: "STRING_VALUE", // required
 * //       Metrics: { // LeaderboardMetricMap // required
 * //         "<keys>": Number("double"),
 * //       },
 * //       Producer: "MLFLOW" || "EXTERNAL",
 * //       SourceId: "STRING_VALUE",
 * //       SourceUrl: "STRING_VALUE",
 * //       References: { // LeaderboardReferenceMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //       RecordedAt: new Date("TIMESTAMP"), // required
 * //       IngestedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   CreationTime: new Date("TIMESTAMP"),
 * //   LastModifiedTime: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetCandidateCommandInput - {@link GetCandidateCommandInput}
 * @returns {@link GetCandidateCommandOutput}
 * @see {@link GetCandidateCommandInput} for command's `input` shape.
 * @see {@link GetCandidateCommandOutput} for command's `response` shape.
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
export class GetCandidateCommand extends command<GetCandidateCommandInput, GetCandidateCommandOutput>(
  _ep0,
  _mw0,
  "GetCandidate",
  GetCandidate$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetCandidateRequest;
      output: GetCandidateResponse;
    };
    sdk: {
      input: GetCandidateCommandInput;
      output: GetCandidateCommandOutput;
    };
  };
}
