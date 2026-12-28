// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppMonetizationClient } from "../AppMonetizationClient";
import { ListMetricsCommand, ListMetricsCommandInput, ListMetricsCommandOutput } from "../commands/ListMetricsCommand";
import type { AppMonetizationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMetrics: (
  config: AppMonetizationPaginationConfiguration,
  input: ListMetricsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMetricsCommandOutput, NonNullable<ListMetricsCommandOutput["metrics"]>[number]> = createPaginator<
  AppMonetizationPaginationConfiguration,
  ListMetricsCommandInput,
  ListMetricsCommandOutput,
  NonNullable<ListMetricsCommandOutput["metrics"]>[number]
>(AppMonetizationClient, ListMetricsCommand, "nextToken", "nextToken", "maxResults", "metrics");
