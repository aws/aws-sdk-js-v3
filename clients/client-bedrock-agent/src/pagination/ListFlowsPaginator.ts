// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import { ListFlowsCommand, ListFlowsCommandInput, ListFlowsCommandOutput } from "../commands/ListFlowsCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFlows: (
  config: BedrockAgentPaginationConfiguration,
  input: ListFlowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFlowsCommandOutput, NonNullable<ListFlowsCommandOutput["flowSummaries"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListFlowsCommandInput,
  ListFlowsCommandOutput,
  NonNullable<ListFlowsCommandOutput["flowSummaries"]>[number]
>(BedrockAgentClient, ListFlowsCommand, "nextToken", "nextToken", "maxResults", "flowSummaries");
