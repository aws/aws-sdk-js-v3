// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import {
  ListAgentAliasesCommand,
  ListAgentAliasesCommandInput,
  ListAgentAliasesCommandOutput,
} from "../commands/ListAgentAliasesCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentAliases: (
  config: BedrockAgentPaginationConfiguration,
  input: ListAgentAliasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentAliasesCommandOutput, NonNullable<ListAgentAliasesCommandOutput["agentAliasSummaries"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListAgentAliasesCommandInput,
  ListAgentAliasesCommandOutput,
  NonNullable<ListAgentAliasesCommandOutput["agentAliasSummaries"]>[number]
>(BedrockAgentClient, ListAgentAliasesCommand, "nextToken", "nextToken", "maxResults", "agentAliasSummaries");
