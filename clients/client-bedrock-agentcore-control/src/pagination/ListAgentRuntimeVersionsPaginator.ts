// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListAgentRuntimeVersionsCommand,
  ListAgentRuntimeVersionsCommandInput,
  ListAgentRuntimeVersionsCommandOutput,
} from "../commands/ListAgentRuntimeVersionsCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentRuntimeVersions: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListAgentRuntimeVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentRuntimeVersionsCommandOutput, NonNullable<ListAgentRuntimeVersionsCommandOutput["agentRuntimes"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListAgentRuntimeVersionsCommandInput,
  ListAgentRuntimeVersionsCommandOutput,
  NonNullable<ListAgentRuntimeVersionsCommandOutput["agentRuntimes"]>[number]
>(BedrockAgentCoreControlClient, ListAgentRuntimeVersionsCommand, "nextToken", "nextToken", "maxResults", "agentRuntimes");
