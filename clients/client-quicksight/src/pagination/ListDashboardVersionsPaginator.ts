// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDashboardVersionsCommand,
  ListDashboardVersionsCommandInput,
  ListDashboardVersionsCommandOutput,
} from "../commands/ListDashboardVersionsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDashboardVersions: (
  config: QuickSightPaginationConfiguration,
  input: ListDashboardVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDashboardVersionsCommandOutput, NonNullable<ListDashboardVersionsCommandOutput["DashboardVersionSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListDashboardVersionsCommandInput,
  ListDashboardVersionsCommandOutput,
  NonNullable<ListDashboardVersionsCommandOutput["DashboardVersionSummaryList"]>[number]
>(QuickSightClient, ListDashboardVersionsCommand, "NextToken", "NextToken", "MaxResults", "DashboardVersionSummaryList");
