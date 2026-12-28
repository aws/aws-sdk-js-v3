// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchDataSourcesCommand,
  SearchDataSourcesCommandInput,
  SearchDataSourcesCommandOutput,
} from "../commands/SearchDataSourcesCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchDataSources: (
  config: QuickSightPaginationConfiguration,
  input: SearchDataSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchDataSourcesCommandOutput, NonNullable<SearchDataSourcesCommandOutput["DataSourceSummaries"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  SearchDataSourcesCommandInput,
  SearchDataSourcesCommandOutput,
  NonNullable<SearchDataSourcesCommandOutput["DataSourceSummaries"]>[number]
>(QuickSightClient, SearchDataSourcesCommand, "NextToken", "NextToken", "MaxResults", "DataSourceSummaries");
