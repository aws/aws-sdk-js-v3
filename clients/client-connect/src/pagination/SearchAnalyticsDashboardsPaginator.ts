// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchAnalyticsDashboardsCommand,
  SearchAnalyticsDashboardsCommandInput,
  SearchAnalyticsDashboardsCommandOutput,
} from "../commands/SearchAnalyticsDashboardsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchAnalyticsDashboards: (
  config: ConnectPaginationConfiguration,
  input: SearchAnalyticsDashboardsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchAnalyticsDashboardsCommandOutput, NonNullable<SearchAnalyticsDashboardsCommandOutput["Dashboards"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchAnalyticsDashboardsCommandInput,
  SearchAnalyticsDashboardsCommandOutput,
  NonNullable<SearchAnalyticsDashboardsCommandOutput["Dashboards"]>[number]
>(ConnectClient, SearchAnalyticsDashboardsCommand, "NextToken", "NextToken", "MaxResults", "Dashboards");
