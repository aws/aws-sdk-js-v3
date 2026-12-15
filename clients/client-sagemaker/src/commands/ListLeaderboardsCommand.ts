// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListLeaderboardsRequest, ListLeaderboardsResponse } from "../models/models_4";
import { ListLeaderboards$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListLeaderboardsCommand}.
 */
export interface ListLeaderboardsCommandInput extends ListLeaderboardsRequest {}
/**
 * @public
 *
 * The output of {@link ListLeaderboardsCommand}.
 */
export interface ListLeaderboardsCommandOutput extends ListLeaderboardsResponse, __MetadataBearer {}

/**
 * <p>Lists the leaderboards in your account in the current Region.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, ListLeaderboardsCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, ListLeaderboardsCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // ListLeaderboardsRequest
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListLeaderboardsCommand(input);
 * const response = await client.send(command);
 * // { // ListLeaderboardsResponse
 * //   Items: [ // LeaderboardSummaryList
 * //     { // LeaderboardSummary
 * //       Arn: "STRING_VALUE",
 * //       Name: "STRING_VALUE",
 * //       CreationTime: new Date("TIMESTAMP"),
 * //       LastModifiedTime: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListLeaderboardsCommandInput - {@link ListLeaderboardsCommandInput}
 * @returns {@link ListLeaderboardsCommandOutput}
 * @see {@link ListLeaderboardsCommandInput} for command's `input` shape.
 * @see {@link ListLeaderboardsCommandOutput} for command's `response` shape.
 * @see {@link SageMakerClientResolvedConfig | config} for SageMakerClient's `config` shape.
 *
 * @throws {@link SageMakerServiceException}
 * <p>Base exception class for all service exceptions from SageMaker service.</p>
 *
 *
 * @public
 */
export class ListLeaderboardsCommand extends command<ListLeaderboardsCommandInput, ListLeaderboardsCommandOutput>(
  _ep0,
  _mw0,
  "ListLeaderboards",
  ListLeaderboards$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListLeaderboardsRequest;
      output: ListLeaderboardsResponse;
    };
    sdk: {
      input: ListLeaderboardsCommandInput;
      output: ListLeaderboardsCommandOutput;
    };
  };
}
