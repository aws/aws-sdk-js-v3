// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListMetricsCommand, ListMetricsCommandInput, ListMetricsCommandOutput } from "../commands/ListMetricsCommand";
import { ResiliencehubClient } from "../ResiliencehubClient";
import type { ResiliencehubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMetrics: (
  config: ResiliencehubPaginationConfiguration,
  input: ListMetricsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMetricsCommandOutput, NonNullable<ListMetricsCommandOutput["rows"]>[number]> = createPaginator<
  ResiliencehubPaginationConfiguration,
  ListMetricsCommandInput,
  ListMetricsCommandOutput,
  NonNullable<ListMetricsCommandOutput["rows"]>[number]
>(ResiliencehubClient, ListMetricsCommand, "nextToken", "nextToken", "maxResults", "rows");
