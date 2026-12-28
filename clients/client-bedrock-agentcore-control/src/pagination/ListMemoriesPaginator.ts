// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListMemoriesCommand,
  ListMemoriesCommandInput,
  ListMemoriesCommandOutput,
} from "../commands/ListMemoriesCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMemories: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListMemoriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMemoriesCommandOutput, NonNullable<ListMemoriesCommandOutput["memories"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListMemoriesCommandInput,
  ListMemoriesCommandOutput,
  NonNullable<ListMemoriesCommandOutput["memories"]>[number]
>(BedrockAgentCoreControlClient, ListMemoriesCommand, "nextToken", "nextToken", "maxResults", "memories");
