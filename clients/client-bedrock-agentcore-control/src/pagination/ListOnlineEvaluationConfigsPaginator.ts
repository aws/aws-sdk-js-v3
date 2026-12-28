// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListOnlineEvaluationConfigsCommand,
  ListOnlineEvaluationConfigsCommandInput,
  ListOnlineEvaluationConfigsCommandOutput,
} from "../commands/ListOnlineEvaluationConfigsCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOnlineEvaluationConfigs: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListOnlineEvaluationConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOnlineEvaluationConfigsCommandOutput, NonNullable<ListOnlineEvaluationConfigsCommandOutput["onlineEvaluationConfigs"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListOnlineEvaluationConfigsCommandInput,
  ListOnlineEvaluationConfigsCommandOutput,
  NonNullable<ListOnlineEvaluationConfigsCommandOutput["onlineEvaluationConfigs"]>[number]
>(BedrockAgentCoreControlClient, ListOnlineEvaluationConfigsCommand, "nextToken", "nextToken", "maxResults", "onlineEvaluationConfigs");
