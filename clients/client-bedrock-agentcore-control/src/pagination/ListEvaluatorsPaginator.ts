// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListEvaluatorsCommand,
  ListEvaluatorsCommandInput,
  ListEvaluatorsCommandOutput,
} from "../commands/ListEvaluatorsCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEvaluators: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListEvaluatorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEvaluatorsCommandOutput, NonNullable<ListEvaluatorsCommandOutput["evaluators"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListEvaluatorsCommandInput,
  ListEvaluatorsCommandOutput,
  NonNullable<ListEvaluatorsCommandOutput["evaluators"]>[number]
>(BedrockAgentCoreControlClient, ListEvaluatorsCommand, "nextToken", "nextToken", "maxResults", "evaluators");
