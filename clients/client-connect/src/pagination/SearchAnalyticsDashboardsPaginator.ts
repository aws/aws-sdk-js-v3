// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<SearchAnalyticsDashboardsCommandOutput> = createPaginator<
  ConnectPaginationConfiguration,
  SearchAnalyticsDashboardsCommandInput,
  SearchAnalyticsDashboardsCommandOutput
>(ConnectClient, SearchAnalyticsDashboardsCommand, "NextToken", "NextToken", "MaxResults");
