// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import {
  ListFlowVersionsCommand,
  ListFlowVersionsCommandInput,
  ListFlowVersionsCommandOutput,
} from "../commands/ListFlowVersionsCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFlowVersions: (
  config: BedrockAgentPaginationConfiguration,
  input: ListFlowVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFlowVersionsCommandOutput, NonNullable<ListFlowVersionsCommandOutput["flowVersionSummaries"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListFlowVersionsCommandInput,
  ListFlowVersionsCommandOutput,
  NonNullable<ListFlowVersionsCommandOutput["flowVersionSummaries"]>[number]
>(BedrockAgentClient, ListFlowVersionsCommand, "nextToken", "nextToken", "maxResults", "flowVersionSummaries");
