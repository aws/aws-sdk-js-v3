// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetQueryResultsPerformanceMonitorCommand,
  GetQueryResultsPerformanceMonitorCommandInput,
  GetQueryResultsPerformanceMonitorCommandOutput,
} from "../commands/GetQueryResultsPerformanceMonitorCommand";
import { NetworkFlowMonitorClient } from "../NetworkFlowMonitorClient";
import type { NetworkFlowMonitorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetQueryResultsPerformanceMonitor: (
  config: NetworkFlowMonitorPaginationConfiguration,
  input: GetQueryResultsPerformanceMonitorCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetQueryResultsPerformanceMonitorCommandOutput, NonNullable<GetQueryResultsPerformanceMonitorCommandOutput["data"]>[number]> = createPaginator<
  NetworkFlowMonitorPaginationConfiguration,
  GetQueryResultsPerformanceMonitorCommandInput,
  GetQueryResultsPerformanceMonitorCommandOutput,
  NonNullable<GetQueryResultsPerformanceMonitorCommandOutput["data"]>[number]
>(NetworkFlowMonitorClient, GetQueryResultsPerformanceMonitorCommand, "nextToken", "nextToken", "maxResults", "data");
