// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetTimeSeriesServiceStatisticsCommand,
  GetTimeSeriesServiceStatisticsCommandInput,
  GetTimeSeriesServiceStatisticsCommandOutput,
} from "../commands/GetTimeSeriesServiceStatisticsCommand";
import { XRayClient } from "../XRayClient";
import type { XRayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTimeSeriesServiceStatistics: (
  config: XRayPaginationConfiguration,
  input: GetTimeSeriesServiceStatisticsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTimeSeriesServiceStatisticsCommandOutput, NonNullable<GetTimeSeriesServiceStatisticsCommandOutput["TimeSeriesServiceStatistics"]>[number]> = createPaginator<
  XRayPaginationConfiguration,
  GetTimeSeriesServiceStatisticsCommandInput,
  GetTimeSeriesServiceStatisticsCommandOutput,
  NonNullable<GetTimeSeriesServiceStatisticsCommandOutput["TimeSeriesServiceStatistics"]>[number]
>(XRayClient, GetTimeSeriesServiceStatisticsCommand, "NextToken", "NextToken", "", "TimeSeriesServiceStatistics");
