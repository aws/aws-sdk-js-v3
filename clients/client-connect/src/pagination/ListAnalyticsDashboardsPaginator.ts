// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAnalyticsDashboardsCommand,
  ListAnalyticsDashboardsCommandInput,
  ListAnalyticsDashboardsCommandOutput,
} from "../commands/ListAnalyticsDashboardsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnalyticsDashboards: (
  config: ConnectPaginationConfiguration,
  input: ListAnalyticsDashboardsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAnalyticsDashboardsCommandOutput, NonNullable<ListAnalyticsDashboardsCommandOutput["DashboardSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListAnalyticsDashboardsCommandInput,
  ListAnalyticsDashboardsCommandOutput,
  NonNullable<ListAnalyticsDashboardsCommandOutput["DashboardSummaryList"]>[number]
>(ConnectClient, ListAnalyticsDashboardsCommand, "NextToken", "NextToken", "MaxResults", "DashboardSummaryList");
