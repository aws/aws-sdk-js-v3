// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  DescribeMetricFiltersCommand,
  DescribeMetricFiltersCommandInput,
  DescribeMetricFiltersCommandOutput,
} from "../commands/DescribeMetricFiltersCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMetricFilters: (
  config: CloudWatchLogsPaginationConfiguration,
  input: DescribeMetricFiltersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMetricFiltersCommandOutput, NonNullable<DescribeMetricFiltersCommandOutput["metricFilters"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  DescribeMetricFiltersCommandInput,
  DescribeMetricFiltersCommandOutput,
  NonNullable<DescribeMetricFiltersCommandOutput["metricFilters"]>[number]
>(CloudWatchLogsClient, DescribeMetricFiltersCommand, "nextToken", "nextToken", "limit", "metricFilters");
