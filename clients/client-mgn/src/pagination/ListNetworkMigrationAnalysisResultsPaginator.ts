// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkMigrationAnalysisResultsCommand,
  ListNetworkMigrationAnalysisResultsCommandInput,
  ListNetworkMigrationAnalysisResultsCommandOutput,
} from "../commands/ListNetworkMigrationAnalysisResultsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkMigrationAnalysisResults: (
  config: MgnPaginationConfiguration,
  input: ListNetworkMigrationAnalysisResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkMigrationAnalysisResultsCommandOutput, NonNullable<ListNetworkMigrationAnalysisResultsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListNetworkMigrationAnalysisResultsCommandInput,
  ListNetworkMigrationAnalysisResultsCommandOutput,
  NonNullable<ListNetworkMigrationAnalysisResultsCommandOutput["items"]>[number]
>(MgnClient, ListNetworkMigrationAnalysisResultsCommand, "nextToken", "nextToken", "maxResults", "items");
