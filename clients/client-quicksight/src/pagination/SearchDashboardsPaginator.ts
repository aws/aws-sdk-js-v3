// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchDashboardsCommand,
  SearchDashboardsCommandInput,
  SearchDashboardsCommandOutput,
} from "../commands/SearchDashboardsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchDashboards: (
  config: QuickSightPaginationConfiguration,
  input: SearchDashboardsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchDashboardsCommandOutput, NonNullable<SearchDashboardsCommandOutput["DashboardSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  SearchDashboardsCommandInput,
  SearchDashboardsCommandOutput,
  NonNullable<SearchDashboardsCommandOutput["DashboardSummaryList"]>[number]
>(QuickSightClient, SearchDashboardsCommand, "NextToken", "NextToken", "MaxResults", "DashboardSummaryList");
