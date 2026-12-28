// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import {
  ListAgentVersionsCommand,
  ListAgentVersionsCommandInput,
  ListAgentVersionsCommandOutput,
} from "../commands/ListAgentVersionsCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentVersions: (
  config: BedrockAgentPaginationConfiguration,
  input: ListAgentVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentVersionsCommandOutput, NonNullable<ListAgentVersionsCommandOutput["agentVersionSummaries"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListAgentVersionsCommandInput,
  ListAgentVersionsCommandOutput,
  NonNullable<ListAgentVersionsCommandOutput["agentVersionSummaries"]>[number]
>(BedrockAgentClient, ListAgentVersionsCommand, "nextToken", "nextToken", "maxResults", "agentVersionSummaries");
