// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAppMonitorsCommand,
  ListAppMonitorsCommandInput,
  ListAppMonitorsCommandOutput,
} from "../commands/ListAppMonitorsCommand";
import { RUMClient } from "../RUMClient";
import type { RUMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAppMonitors: (
  config: RUMPaginationConfiguration,
  input: ListAppMonitorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAppMonitorsCommandOutput, NonNullable<ListAppMonitorsCommandOutput["AppMonitorSummaries"]>[number]> = createPaginator<
  RUMPaginationConfiguration,
  ListAppMonitorsCommandInput,
  ListAppMonitorsCommandOutput,
  NonNullable<ListAppMonitorsCommandOutput["AppMonitorSummaries"]>[number]
>(RUMClient, ListAppMonitorsCommand, "NextToken", "NextToken", "MaxResults", "AppMonitorSummaries");
