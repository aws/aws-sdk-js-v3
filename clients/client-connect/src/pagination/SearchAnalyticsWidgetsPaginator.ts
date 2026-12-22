// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<SearchAnalyticsWidgetsCommandOutput> = createPaginator<
  ConnectPaginationConfiguration,
  SearchAnalyticsWidgetsCommandInput,
  SearchAnalyticsWidgetsCommandOutput
>(ConnectClient, SearchAnalyticsWidgetsCommand, "NextToken", "NextToken", "MaxResults");
