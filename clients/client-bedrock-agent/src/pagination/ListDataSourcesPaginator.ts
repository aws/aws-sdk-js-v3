// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import {
  ListDataSourcesCommand,
  ListDataSourcesCommandInput,
  ListDataSourcesCommandOutput,
} from "../commands/ListDataSourcesCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSources: (
  config: BedrockAgentPaginationConfiguration,
  input: ListDataSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSourcesCommandOutput, NonNullable<ListDataSourcesCommandOutput["dataSourceSummaries"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListDataSourcesCommandInput,
  ListDataSourcesCommandOutput,
  NonNullable<ListDataSourcesCommandOutput["dataSourceSummaries"]>[number]
>(BedrockAgentClient, ListDataSourcesCommand, "nextToken", "nextToken", "maxResults", "dataSourceSummaries");
