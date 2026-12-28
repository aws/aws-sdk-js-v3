// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAnomalyMonitorsCommand,
  GetAnomalyMonitorsCommandInput,
  GetAnomalyMonitorsCommandOutput,
} from "../commands/GetAnomalyMonitorsCommand";
import { CostExplorerClient } from "../CostExplorerClient";
import type { CostExplorerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAnomalyMonitors: (
  config: CostExplorerPaginationConfiguration,
  input: GetAnomalyMonitorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAnomalyMonitorsCommandOutput, NonNullable<GetAnomalyMonitorsCommandOutput["AnomalyMonitors"]>[number]> = createPaginator<
  CostExplorerPaginationConfiguration,
  GetAnomalyMonitorsCommandInput,
  GetAnomalyMonitorsCommandOutput,
  NonNullable<GetAnomalyMonitorsCommandOutput["AnomalyMonitors"]>[number]
>(CostExplorerClient, GetAnomalyMonitorsCommand, "NextPageToken", "NextPageToken", "MaxResults", "AnomalyMonitors");
