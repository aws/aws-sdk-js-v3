// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMonitorsCommand,
  ListMonitorsCommandInput,
  ListMonitorsCommandOutput,
} from "../commands/ListMonitorsCommand";
import { ForecastClient } from "../ForecastClient";
import type { ForecastPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMonitors: (
  config: ForecastPaginationConfiguration,
  input: ListMonitorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMonitorsCommandOutput, NonNullable<ListMonitorsCommandOutput["Monitors"]>[number]> = createPaginator<
  ForecastPaginationConfiguration,
  ListMonitorsCommandInput,
  ListMonitorsCommandOutput,
  NonNullable<ListMonitorsCommandOutput["Monitors"]>[number]
>(ForecastClient, ListMonitorsCommand, "NextToken", "NextToken", "MaxResults", "Monitors");
