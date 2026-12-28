// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import {
  ListFlowAliasesCommand,
  ListFlowAliasesCommandInput,
  ListFlowAliasesCommandOutput,
} from "../commands/ListFlowAliasesCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFlowAliases: (
  config: BedrockAgentPaginationConfiguration,
  input: ListFlowAliasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFlowAliasesCommandOutput, NonNullable<ListFlowAliasesCommandOutput["flowAliasSummaries"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListFlowAliasesCommandInput,
  ListFlowAliasesCommandOutput,
  NonNullable<ListFlowAliasesCommandOutput["flowAliasSummaries"]>[number]
>(BedrockAgentClient, ListFlowAliasesCommand, "nextToken", "nextToken", "maxResults", "flowAliasSummaries");
