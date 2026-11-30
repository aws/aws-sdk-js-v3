// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetLeaderboardRequest, GetLeaderboardResponse } from "../models/models_4";
import { GetLeaderboard$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetLeaderboardCommand}.
 */
export interface GetLeaderboardCommandInput extends GetLeaderboardRequest {}
/**
 * @public
 *
 * The output of {@link GetLeaderboardCommand}.
 */
export interface GetLeaderboardCommandOutput extends GetLeaderboardResponse, __MetadataBearer {}

/**
 * <p>Returns information about a leaderboard.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, GetLeaderboardCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, GetLeaderboardCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // GetLeaderboardRequest
 *   Arn: "STRING_VALUE", // required
 * };
 * const command = new GetLeaderboardCommand(input);
 * const response = await client.send(command);
 * // { // GetLeaderboardResponse
 * //   Arn: "STRING_VALUE",
 * //   Name: "STRING_VALUE",
 * //   Type: "CUSTOMER_MODEL",
 * //   Description: "STRING_VALUE",
 * //   RequiredMetrics: [ // LeaderboardRequiredMetricList
 * //     { // LeaderboardRequiredMetric
 * //       CriterionName: "STRING_VALUE", // required
 * //       MetricNames: [ // LeaderboardMetricNameList // required
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //   ],
 * //   Tags: [ // TagList
 * //     { // Tag
 * //       Key: "STRING_VALUE", // required
 * //       Value: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   CreationTime: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetLeaderboardCommandInput - {@link GetLeaderboardCommandInput}
 * @returns {@link GetLeaderboardCommandOutput}
 * @see {@link GetLeaderboardCommandInput} for command's `input` shape.
 * @see {@link GetLeaderboardCommandOutput} for command's `response` shape.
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
export class GetLeaderboardCommand extends command<GetLeaderboardCommandInput, GetLeaderboardCommandOutput>(
  _ep0,
  _mw0,
  "GetLeaderboard",
  GetLeaderboard$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetLeaderboardRequest;
      output: GetLeaderboardResponse;
    };
    sdk: {
      input: GetLeaderboardCommandInput;
      output: GetLeaderboardCommandOutput;
    };
  };
}
