// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListAgentRuntimesCommand,
  ListAgentRuntimesCommandInput,
  ListAgentRuntimesCommandOutput,
} from "../commands/ListAgentRuntimesCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentRuntimes: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListAgentRuntimesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentRuntimesCommandOutput, NonNullable<ListAgentRuntimesCommandOutput["agentRuntimes"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListAgentRuntimesCommandInput,
  ListAgentRuntimesCommandOutput,
  NonNullable<ListAgentRuntimesCommandOutput["agentRuntimes"]>[number]
>(BedrockAgentCoreControlClient, ListAgentRuntimesCommand, "nextToken", "nextToken", "maxResults", "agentRuntimes");
