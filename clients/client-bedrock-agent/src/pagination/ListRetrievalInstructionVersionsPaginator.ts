// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import {
  ListRetrievalInstructionVersionsCommand,
  ListRetrievalInstructionVersionsCommandInput,
  ListRetrievalInstructionVersionsCommandOutput,
} from "../commands/ListRetrievalInstructionVersionsCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRetrievalInstructionVersions: (
  config: BedrockAgentPaginationConfiguration,
  input: ListRetrievalInstructionVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRetrievalInstructionVersionsCommandOutput, NonNullable<ListRetrievalInstructionVersionsCommandOutput["retrievalInstructionVersionSummaries"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListRetrievalInstructionVersionsCommandInput,
  ListRetrievalInstructionVersionsCommandOutput,
  NonNullable<ListRetrievalInstructionVersionsCommandOutput["retrievalInstructionVersionSummaries"]>[number]
>(BedrockAgentClient, ListRetrievalInstructionVersionsCommand, "nextToken", "nextToken", "maxResults", "retrievalInstructionVersionSummaries");
