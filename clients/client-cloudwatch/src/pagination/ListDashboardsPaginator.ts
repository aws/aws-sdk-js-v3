// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchClient } from "../CloudWatchClient";
import {
  ListDashboardsCommand,
  ListDashboardsCommandInput,
  ListDashboardsCommandOutput,
} from "../commands/ListDashboardsCommand";
import type { CloudWatchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDashboards: (
  config: CloudWatchPaginationConfiguration,
  input: ListDashboardsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDashboardsCommandOutput, NonNullable<ListDashboardsCommandOutput["DashboardEntries"]>[number]> = createPaginator<
  CloudWatchPaginationConfiguration,
  ListDashboardsCommandInput,
  ListDashboardsCommandOutput,
  NonNullable<ListDashboardsCommandOutput["DashboardEntries"]>[number]
>(CloudWatchClient, ListDashboardsCommand, "NextToken", "NextToken", "", "DashboardEntries");
