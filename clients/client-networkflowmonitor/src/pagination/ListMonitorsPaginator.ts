// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMonitorsCommand,
  ListMonitorsCommandInput,
  ListMonitorsCommandOutput,
} from "../commands/ListMonitorsCommand";
import { NetworkFlowMonitorClient } from "../NetworkFlowMonitorClient";
import type { NetworkFlowMonitorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMonitors: (
  config: NetworkFlowMonitorPaginationConfiguration,
  input: ListMonitorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMonitorsCommandOutput, NonNullable<ListMonitorsCommandOutput["monitors"]>[number]> = createPaginator<
  NetworkFlowMonitorPaginationConfiguration,
  ListMonitorsCommandInput,
  ListMonitorsCommandOutput,
  NonNullable<ListMonitorsCommandOutput["monitors"]>[number]
>(NetworkFlowMonitorClient, ListMonitorsCommand, "nextToken", "nextToken", "maxResults", "monitors");
