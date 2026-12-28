// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListAgentInsightStoresCommand,
  ListAgentInsightStoresCommandInput,
  ListAgentInsightStoresCommandOutput,
} from "../commands/ListAgentInsightStoresCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentInsightStores: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListAgentInsightStoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentInsightStoresCommandOutput, NonNullable<ListAgentInsightStoresCommandOutput["agentInsightStores"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListAgentInsightStoresCommandInput,
  ListAgentInsightStoresCommandOutput,
  NonNullable<ListAgentInsightStoresCommandOutput["agentInsightStores"]>[number]
>(BedrockAgentCoreControlClient, ListAgentInsightStoresCommand, "nextToken", "nextToken", "maxResults", "agentInsightStores");
