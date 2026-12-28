// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchAnalyticsWidgetsCommand,
  SearchAnalyticsWidgetsCommandInput,
  SearchAnalyticsWidgetsCommandOutput,
} from "../commands/SearchAnalyticsWidgetsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchAnalyticsWidgets: (
  config: ConnectPaginationConfiguration,
  input: SearchAnalyticsWidgetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchAnalyticsWidgetsCommandOutput, NonNullable<SearchAnalyticsWidgetsCommandOutput["Widgets"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchAnalyticsWidgetsCommandInput,
  SearchAnalyticsWidgetsCommandOutput,
  NonNullable<SearchAnalyticsWidgetsCommandOutput["Widgets"]>[number]
>(ConnectClient, SearchAnalyticsWidgetsCommand, "NextToken", "NextToken", "MaxResults", "Widgets");
