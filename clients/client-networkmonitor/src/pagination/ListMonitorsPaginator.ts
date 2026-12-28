// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMonitorsCommand,
  ListMonitorsCommandInput,
  ListMonitorsCommandOutput,
} from "../commands/ListMonitorsCommand";
import { NetworkMonitorClient } from "../NetworkMonitorClient";
import type { NetworkMonitorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMonitors: (
  config: NetworkMonitorPaginationConfiguration,
  input: ListMonitorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMonitorsCommandOutput, NonNullable<ListMonitorsCommandOutput["monitors"]>[number]> = createPaginator<
  NetworkMonitorPaginationConfiguration,
  ListMonitorsCommandInput,
  ListMonitorsCommandOutput,
  NonNullable<ListMonitorsCommandOutput["monitors"]>[number]
>(NetworkMonitorClient, ListMonitorsCommand, "nextToken", "nextToken", "maxResults", "monitors");
