// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPerformanceMonitorsCommand,
  ListPerformanceMonitorsCommandInput,
  ListPerformanceMonitorsCommandOutput,
} from "../commands/ListPerformanceMonitorsCommand";
import { NetworkFlowMonitorClient } from "../NetworkFlowMonitorClient";
import type { NetworkFlowMonitorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPerformanceMonitors: (
  config: NetworkFlowMonitorPaginationConfiguration,
  input: ListPerformanceMonitorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPerformanceMonitorsCommandOutput, NonNullable<ListPerformanceMonitorsCommandOutput["monitors"]>[number]> = createPaginator<
  NetworkFlowMonitorPaginationConfiguration,
  ListPerformanceMonitorsCommandInput,
  ListPerformanceMonitorsCommandOutput,
  NonNullable<ListPerformanceMonitorsCommandOutput["monitors"]>[number]
>(NetworkFlowMonitorClient, ListPerformanceMonitorsCommand, "nextToken", "nextToken", "maxResults", "monitors");
