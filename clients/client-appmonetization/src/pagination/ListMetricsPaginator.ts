// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListMetricsCommandOutput> = createPaginator<
  AppMonetizationPaginationConfiguration,
  ListMetricsCommandInput,
  ListMetricsCommandOutput
>(AppMonetizationClient, ListMetricsCommand, "nextToken", "nextToken", "maxResults");
