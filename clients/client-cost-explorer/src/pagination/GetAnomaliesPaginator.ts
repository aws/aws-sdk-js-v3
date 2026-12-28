// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAnomaliesCommand,
  GetAnomaliesCommandInput,
  GetAnomaliesCommandOutput,
} from "../commands/GetAnomaliesCommand";
import { CostExplorerClient } from "../CostExplorerClient";
import type { CostExplorerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAnomalies: (
  config: CostExplorerPaginationConfiguration,
  input: GetAnomaliesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAnomaliesCommandOutput, NonNullable<GetAnomaliesCommandOutput["Anomalies"]>[number]> = createPaginator<
  CostExplorerPaginationConfiguration,
  GetAnomaliesCommandInput,
  GetAnomaliesCommandOutput,
  NonNullable<GetAnomaliesCommandOutput["Anomalies"]>[number]
>(CostExplorerClient, GetAnomaliesCommand, "NextPageToken", "NextPageToken", "MaxResults", "Anomalies");
