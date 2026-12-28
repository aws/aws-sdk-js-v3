// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEfficiencyMetricsCommand,
  ListEfficiencyMetricsCommandInput,
  ListEfficiencyMetricsCommandOutput,
} from "../commands/ListEfficiencyMetricsCommand";
import { CostOptimizationHubClient } from "../CostOptimizationHubClient";
import type { CostOptimizationHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEfficiencyMetrics: (
  config: CostOptimizationHubPaginationConfiguration,
  input: ListEfficiencyMetricsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEfficiencyMetricsCommandOutput, NonNullable<ListEfficiencyMetricsCommandOutput["efficiencyMetricsByGroup"]>[number]> = createPaginator<
  CostOptimizationHubPaginationConfiguration,
  ListEfficiencyMetricsCommandInput,
  ListEfficiencyMetricsCommandOutput,
  NonNullable<ListEfficiencyMetricsCommandOutput["efficiencyMetricsByGroup"]>[number]
>(CostOptimizationHubClient, ListEfficiencyMetricsCommand, "nextToken", "nextToken", "maxResults", "efficiencyMetricsByGroup");
