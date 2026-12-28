// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchMetricsCommand,
  SearchMetricsCommandInput,
  SearchMetricsCommandOutput,
} from "../commands/SearchMetricsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchMetrics: (
  config: ConnectPaginationConfiguration,
  input: SearchMetricsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchMetricsCommandOutput, NonNullable<SearchMetricsCommandOutput["Metrics"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchMetricsCommandInput,
  SearchMetricsCommandOutput,
  NonNullable<SearchMetricsCommandOutput["Metrics"]>[number]
>(ConnectClient, SearchMetricsCommand, "NextToken", "NextToken", "MaxResults", "Metrics");
