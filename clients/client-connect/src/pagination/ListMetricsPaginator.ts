// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListMetricsCommand, ListMetricsCommandInput, ListMetricsCommandOutput } from "../commands/ListMetricsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMetrics: (
  config: ConnectPaginationConfiguration,
  input: ListMetricsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMetricsCommandOutput, NonNullable<ListMetricsCommandOutput["MetricSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListMetricsCommandInput,
  ListMetricsCommandOutput,
  NonNullable<ListMetricsCommandOutput["MetricSummaryList"]>[number]
>(ConnectClient, ListMetricsCommand, "NextToken", "NextToken", "MaxResults", "MetricSummaryList");
