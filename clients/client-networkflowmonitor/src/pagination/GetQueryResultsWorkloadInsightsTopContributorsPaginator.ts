// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetQueryResultsWorkloadInsightsTopContributorsCommand,
  GetQueryResultsWorkloadInsightsTopContributorsCommandInput,
  GetQueryResultsWorkloadInsightsTopContributorsCommandOutput,
} from "../commands/GetQueryResultsWorkloadInsightsTopContributorsCommand";
import { NetworkFlowMonitorClient } from "../NetworkFlowMonitorClient";
import type { NetworkFlowMonitorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetQueryResultsWorkloadInsightsTopContributors: (
  config: NetworkFlowMonitorPaginationConfiguration,
  input: GetQueryResultsWorkloadInsightsTopContributorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetQueryResultsWorkloadInsightsTopContributorsCommandOutput, NonNullable<GetQueryResultsWorkloadInsightsTopContributorsCommandOutput["topContributors"]>[number]> = createPaginator<
  NetworkFlowMonitorPaginationConfiguration,
  GetQueryResultsWorkloadInsightsTopContributorsCommandInput,
  GetQueryResultsWorkloadInsightsTopContributorsCommandOutput,
  NonNullable<GetQueryResultsWorkloadInsightsTopContributorsCommandOutput["topContributors"]>[number]
>(NetworkFlowMonitorClient, GetQueryResultsWorkloadInsightsTopContributorsCommand, "nextToken", "nextToken", "maxResults", "topContributors");
