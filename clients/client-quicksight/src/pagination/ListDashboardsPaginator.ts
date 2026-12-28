// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDashboardsCommand,
  ListDashboardsCommandInput,
  ListDashboardsCommandOutput,
} from "../commands/ListDashboardsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDashboards: (
  config: QuickSightPaginationConfiguration,
  input: ListDashboardsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDashboardsCommandOutput, NonNullable<ListDashboardsCommandOutput["DashboardSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListDashboardsCommandInput,
  ListDashboardsCommandOutput,
  NonNullable<ListDashboardsCommandOutput["DashboardSummaryList"]>[number]
>(QuickSightClient, ListDashboardsCommand, "NextToken", "NextToken", "MaxResults", "DashboardSummaryList");
