// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListAppsCommand, ListAppsCommandInput, ListAppsCommandOutput } from "../commands/ListAppsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApps: (
  config: QuickSightPaginationConfiguration,
  input: ListAppsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAppsCommandOutput, NonNullable<ListAppsCommandOutput["AppSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListAppsCommandInput,
  ListAppsCommandOutput,
  NonNullable<ListAppsCommandOutput["AppSummaryList"]>[number]
>(QuickSightClient, ListAppsCommand, "NextToken", "NextToken", "MaxResults", "AppSummaryList");
