// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import {
  ListRetrievalInstructionsCommand,
  ListRetrievalInstructionsCommandInput,
  ListRetrievalInstructionsCommandOutput,
} from "../commands/ListRetrievalInstructionsCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRetrievalInstructions: (
  config: BedrockAgentPaginationConfiguration,
  input: ListRetrievalInstructionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRetrievalInstructionsCommandOutput, NonNullable<ListRetrievalInstructionsCommandOutput["retrievalInstructionSummaries"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListRetrievalInstructionsCommandInput,
  ListRetrievalInstructionsCommandOutput,
  NonNullable<ListRetrievalInstructionsCommandOutput["retrievalInstructionSummaries"]>[number]
>(BedrockAgentClient, ListRetrievalInstructionsCommand, "nextToken", "nextToken", "maxResults", "retrievalInstructionSummaries");
