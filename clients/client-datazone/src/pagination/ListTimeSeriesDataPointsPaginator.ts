// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTimeSeriesDataPointsCommand,
  ListTimeSeriesDataPointsCommandInput,
  ListTimeSeriesDataPointsCommandOutput,
} from "../commands/ListTimeSeriesDataPointsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTimeSeriesDataPoints: (
  config: DataZonePaginationConfiguration,
  input: ListTimeSeriesDataPointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTimeSeriesDataPointsCommandOutput, NonNullable<ListTimeSeriesDataPointsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListTimeSeriesDataPointsCommandInput,
  ListTimeSeriesDataPointsCommandOutput,
  NonNullable<ListTimeSeriesDataPointsCommandOutput["items"]>[number]
>(DataZoneClient, ListTimeSeriesDataPointsCommand, "nextToken", "nextToken", "maxResults", "items");
