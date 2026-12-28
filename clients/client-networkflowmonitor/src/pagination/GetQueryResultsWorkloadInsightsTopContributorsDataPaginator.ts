// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetQueryResultsWorkloadInsightsTopContributorsDataCommand,
  GetQueryResultsWorkloadInsightsTopContributorsDataCommandInput,
  GetQueryResultsWorkloadInsightsTopContributorsDataCommandOutput,
} from "../commands/GetQueryResultsWorkloadInsightsTopContributorsDataCommand";
import { NetworkFlowMonitorClient } from "../NetworkFlowMonitorClient";
import type { NetworkFlowMonitorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetQueryResultsWorkloadInsightsTopContributorsData: (
  config: NetworkFlowMonitorPaginationConfiguration,
  input: GetQueryResultsWorkloadInsightsTopContributorsDataCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetQueryResultsWorkloadInsightsTopContributorsDataCommandOutput, NonNullable<GetQueryResultsWorkloadInsightsTopContributorsDataCommandOutput["datapoints"]>[number]> = createPaginator<
  NetworkFlowMonitorPaginationConfiguration,
  GetQueryResultsWorkloadInsightsTopContributorsDataCommandInput,
  GetQueryResultsWorkloadInsightsTopContributorsDataCommandOutput,
  NonNullable<GetQueryResultsWorkloadInsightsTopContributorsDataCommandOutput["datapoints"]>[number]
>(NetworkFlowMonitorClient, GetQueryResultsWorkloadInsightsTopContributorsDataCommand, "nextToken", "nextToken", "maxResults", "datapoints");
