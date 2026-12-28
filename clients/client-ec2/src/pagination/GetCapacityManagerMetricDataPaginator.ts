// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetCapacityManagerMetricDataCommand,
  GetCapacityManagerMetricDataCommandInput,
  GetCapacityManagerMetricDataCommandOutput,
} from "../commands/GetCapacityManagerMetricDataCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetCapacityManagerMetricData: (
  config: EC2PaginationConfiguration,
  input: GetCapacityManagerMetricDataCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetCapacityManagerMetricDataCommandOutput, NonNullable<GetCapacityManagerMetricDataCommandOutput["MetricDataResults"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetCapacityManagerMetricDataCommandInput,
  GetCapacityManagerMetricDataCommandOutput,
  NonNullable<GetCapacityManagerMetricDataCommandOutput["MetricDataResults"]>[number]
>(EC2Client, GetCapacityManagerMetricDataCommand, "NextToken", "NextToken", "MaxResults", "MetricDataResults");
