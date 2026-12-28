// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchDataSetsCommand,
  SearchDataSetsCommandInput,
  SearchDataSetsCommandOutput,
} from "../commands/SearchDataSetsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchDataSets: (
  config: QuickSightPaginationConfiguration,
  input: SearchDataSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchDataSetsCommandOutput, NonNullable<SearchDataSetsCommandOutput["DataSetSummaries"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  SearchDataSetsCommandInput,
  SearchDataSetsCommandOutput,
  NonNullable<SearchDataSetsCommandOutput["DataSetSummaries"]>[number]
>(QuickSightClient, SearchDataSetsCommand, "NextToken", "NextToken", "MaxResults", "DataSetSummaries");
