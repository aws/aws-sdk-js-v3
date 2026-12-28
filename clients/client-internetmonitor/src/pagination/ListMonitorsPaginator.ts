// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMonitorsCommand,
  ListMonitorsCommandInput,
  ListMonitorsCommandOutput,
} from "../commands/ListMonitorsCommand";
import { InternetMonitorClient } from "../InternetMonitorClient";
import type { InternetMonitorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMonitors: (
  config: InternetMonitorPaginationConfiguration,
  input: ListMonitorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMonitorsCommandOutput, NonNullable<ListMonitorsCommandOutput["Monitors"]>[number]> = createPaginator<
  InternetMonitorPaginationConfiguration,
  ListMonitorsCommandInput,
  ListMonitorsCommandOutput,
  NonNullable<ListMonitorsCommandOutput["Monitors"]>[number]
>(InternetMonitorClient, ListMonitorsCommand, "NextToken", "NextToken", "MaxResults", "Monitors");
