// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import {
  ListAgentKnowledgeBasesCommand,
  ListAgentKnowledgeBasesCommandInput,
  ListAgentKnowledgeBasesCommandOutput,
} from "../commands/ListAgentKnowledgeBasesCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentKnowledgeBases: (
  config: BedrockAgentPaginationConfiguration,
  input: ListAgentKnowledgeBasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentKnowledgeBasesCommandOutput, NonNullable<ListAgentKnowledgeBasesCommandOutput["agentKnowledgeBaseSummaries"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListAgentKnowledgeBasesCommandInput,
  ListAgentKnowledgeBasesCommandOutput,
  NonNullable<ListAgentKnowledgeBasesCommandOutput["agentKnowledgeBaseSummaries"]>[number]
>(BedrockAgentClient, ListAgentKnowledgeBasesCommand, "nextToken", "nextToken", "maxResults", "agentKnowledgeBaseSummaries");
