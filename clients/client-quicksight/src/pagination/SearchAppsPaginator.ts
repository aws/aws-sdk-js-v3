// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { SearchAppsCommand, SearchAppsCommandInput, SearchAppsCommandOutput } from "../commands/SearchAppsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchApps: (
  config: QuickSightPaginationConfiguration,
  input: SearchAppsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchAppsCommandOutput, NonNullable<SearchAppsCommandOutput["AppSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  SearchAppsCommandInput,
  SearchAppsCommandOutput,
  NonNullable<SearchAppsCommandOutput["AppSummaryList"]>[number]
>(QuickSightClient, SearchAppsCommand, "NextToken", "NextToken", "MaxResults", "AppSummaryList");
