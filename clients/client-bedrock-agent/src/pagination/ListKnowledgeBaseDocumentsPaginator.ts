// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import {
  ListKnowledgeBaseDocumentsCommand,
  ListKnowledgeBaseDocumentsCommandInput,
  ListKnowledgeBaseDocumentsCommandOutput,
} from "../commands/ListKnowledgeBaseDocumentsCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListKnowledgeBaseDocuments: (
  config: BedrockAgentPaginationConfiguration,
  input: ListKnowledgeBaseDocumentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListKnowledgeBaseDocumentsCommandOutput, NonNullable<ListKnowledgeBaseDocumentsCommandOutput["documentDetails"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListKnowledgeBaseDocumentsCommandInput,
  ListKnowledgeBaseDocumentsCommandOutput,
  NonNullable<ListKnowledgeBaseDocumentsCommandOutput["documentDetails"]>[number]
>(BedrockAgentClient, ListKnowledgeBaseDocumentsCommand, "nextToken", "nextToken", "maxResults", "documentDetails");
