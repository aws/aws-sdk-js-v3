// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import { ListAgentsCommand, ListAgentsCommandInput, ListAgentsCommandOutput } from "../commands/ListAgentsCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgents: (
  config: BedrockAgentPaginationConfiguration,
  input: ListAgentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentsCommandOutput, NonNullable<ListAgentsCommandOutput["agentSummaries"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListAgentsCommandInput,
  ListAgentsCommandOutput,
  NonNullable<ListAgentsCommandOutput["agentSummaries"]>[number]
>(BedrockAgentClient, ListAgentsCommand, "nextToken", "nextToken", "maxResults", "agentSummaries");
