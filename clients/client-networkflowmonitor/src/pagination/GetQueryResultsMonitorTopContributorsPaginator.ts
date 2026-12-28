// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetQueryResultsMonitorTopContributorsCommand,
  GetQueryResultsMonitorTopContributorsCommandInput,
  GetQueryResultsMonitorTopContributorsCommandOutput,
} from "../commands/GetQueryResultsMonitorTopContributorsCommand";
import { NetworkFlowMonitorClient } from "../NetworkFlowMonitorClient";
import type { NetworkFlowMonitorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetQueryResultsMonitorTopContributors: (
  config: NetworkFlowMonitorPaginationConfiguration,
  input: GetQueryResultsMonitorTopContributorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetQueryResultsMonitorTopContributorsCommandOutput, NonNullable<GetQueryResultsMonitorTopContributorsCommandOutput["topContributors"]>[number]> = createPaginator<
  NetworkFlowMonitorPaginationConfiguration,
  GetQueryResultsMonitorTopContributorsCommandInput,
  GetQueryResultsMonitorTopContributorsCommandOutput,
  NonNullable<GetQueryResultsMonitorTopContributorsCommandOutput["topContributors"]>[number]
>(NetworkFlowMonitorClient, GetQueryResultsMonitorTopContributorsCommand, "nextToken", "nextToken", "maxResults", "topContributors");
