// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateLeaderboardRequest, CreateLeaderboardResponse } from "../models/models_1";
import { CreateLeaderboard$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateLeaderboardCommand}.
 */
export interface CreateLeaderboardCommandInput extends CreateLeaderboardRequest {}
/**
 * @public
 *
 * The output of {@link CreateLeaderboardCommand}.
 */
export interface CreateLeaderboardCommandOutput extends CreateLeaderboardResponse, __MetadataBearer {}

/**
 * <p>Creates a leaderboard. A leaderboard ranks candidates, such as your models, by the evaluation metrics that you add to it with <code>AddCandidate</code>.</p> <p>The leaderboard name must be unique in your account in the current Region. If a leaderboard with the same name already exists, <code>CreateLeaderboard</code> returns a <code>ResourceAlreadyExists</code> error.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, CreateLeaderboardCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, CreateLeaderboardCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // CreateLeaderboardRequest
 *   Name: "STRING_VALUE", // required
 *   Type: "CUSTOMER_MODEL", // required
 *   Description: "STRING_VALUE",
 *   RequiredMetrics: [ // LeaderboardRequiredMetricList
 *     { // LeaderboardRequiredMetric
 *       CriterionName: "STRING_VALUE", // required
 *       MetricNames: [ // LeaderboardMetricNameList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 *   ClientToken: "STRING_VALUE",
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 * };
 * const command = new CreateLeaderboardCommand(input);
 * const response = await client.send(command);
 * // { // CreateLeaderboardResponse
 * //   Arn: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param CreateLeaderboardCommandInput - {@link CreateLeaderboardCommandInput}
 * @returns {@link CreateLeaderboardCommandOutput}
 * @see {@link CreateLeaderboardCommandInput} for command's `input` shape.
 * @see {@link CreateLeaderboardCommandOutput} for command's `response` shape.
 * @see {@link SageMakerClientResolvedConfig | config} for SageMakerClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>There was a conflict when you attempted to modify a SageMaker entity such as an <code>Experiment</code> or <code>Artifact</code>.</p>
 *
 * @throws {@link ResourceAlreadyExists} (client fault)
 *  <p>The resource that you are trying to create already exists. Use a different resource name, or delete the existing resource before retrying.</p>
 *
 * @throws {@link ResourceLimitExceeded} (client fault)
 *  <p> You have exceeded an SageMaker resource limit. For example, you might have too many training jobs created. </p>
 *
 * @throws {@link SageMakerServiceException}
 * <p>Base exception class for all service exceptions from SageMaker service.</p>
 *
 *
 * @public
 */
export class CreateLeaderboardCommand extends command<CreateLeaderboardCommandInput, CreateLeaderboardCommandOutput>(
  _ep0,
  _mw0,
  "CreateLeaderboard",
  CreateLeaderboard$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateLeaderboardRequest;
      output: CreateLeaderboardResponse;
    };
    sdk: {
      input: CreateLeaderboardCommandInput;
      output: CreateLeaderboardCommandOutput;
    };
  };
}
