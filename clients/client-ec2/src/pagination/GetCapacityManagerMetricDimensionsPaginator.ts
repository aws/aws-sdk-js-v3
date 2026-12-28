// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetCapacityManagerMetricDimensionsCommand,
  GetCapacityManagerMetricDimensionsCommandInput,
  GetCapacityManagerMetricDimensionsCommandOutput,
} from "../commands/GetCapacityManagerMetricDimensionsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetCapacityManagerMetricDimensions: (
  config: EC2PaginationConfiguration,
  input: GetCapacityManagerMetricDimensionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetCapacityManagerMetricDimensionsCommandOutput, NonNullable<GetCapacityManagerMetricDimensionsCommandOutput["MetricDimensionResults"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetCapacityManagerMetricDimensionsCommandInput,
  GetCapacityManagerMetricDimensionsCommandOutput,
  NonNullable<GetCapacityManagerMetricDimensionsCommandOutput["MetricDimensionResults"]>[number]
>(EC2Client, GetCapacityManagerMetricDimensionsCommand, "NextToken", "NextToken", "MaxResults", "MetricDimensionResults");
