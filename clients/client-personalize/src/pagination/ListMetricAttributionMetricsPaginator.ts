// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMetricAttributionMetricsCommand,
  ListMetricAttributionMetricsCommandInput,
  ListMetricAttributionMetricsCommandOutput,
} from "../commands/ListMetricAttributionMetricsCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMetricAttributionMetrics: (
  config: PersonalizePaginationConfiguration,
  input: ListMetricAttributionMetricsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMetricAttributionMetricsCommandOutput, NonNullable<ListMetricAttributionMetricsCommandOutput["metrics"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListMetricAttributionMetricsCommandInput,
  ListMetricAttributionMetricsCommandOutput,
  NonNullable<ListMetricAttributionMetricsCommandOutput["metrics"]>[number]
>(PersonalizeClient, ListMetricAttributionMetricsCommand, "nextToken", "nextToken", "maxResults", "metrics");
