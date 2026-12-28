// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import {
  ListKnowledgeBasesCommand,
  ListKnowledgeBasesCommandInput,
  ListKnowledgeBasesCommandOutput,
} from "../commands/ListKnowledgeBasesCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListKnowledgeBases: (
  config: BedrockAgentPaginationConfiguration,
  input: ListKnowledgeBasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListKnowledgeBasesCommandOutput, NonNullable<ListKnowledgeBasesCommandOutput["knowledgeBaseSummaries"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListKnowledgeBasesCommandInput,
  ListKnowledgeBasesCommandOutput,
  NonNullable<ListKnowledgeBasesCommandOutput["knowledgeBaseSummaries"]>[number]
>(BedrockAgentClient, ListKnowledgeBasesCommand, "nextToken", "nextToken", "maxResults", "knowledgeBaseSummaries");
