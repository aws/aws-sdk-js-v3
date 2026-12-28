// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTimeSeriesCommand,
  ListTimeSeriesCommandInput,
  ListTimeSeriesCommandOutput,
} from "../commands/ListTimeSeriesCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTimeSeries: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListTimeSeriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTimeSeriesCommandOutput, NonNullable<ListTimeSeriesCommandOutput["TimeSeriesSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListTimeSeriesCommandInput,
  ListTimeSeriesCommandOutput,
  NonNullable<ListTimeSeriesCommandOutput["TimeSeriesSummaries"]>[number]
>(IoTSiteWiseClient, ListTimeSeriesCommand, "nextToken", "nextToken", "maxResults", "TimeSeriesSummaries");
