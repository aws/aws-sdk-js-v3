// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAnomalySubscriptionsCommand,
  GetAnomalySubscriptionsCommandInput,
  GetAnomalySubscriptionsCommandOutput,
} from "../commands/GetAnomalySubscriptionsCommand";
import { CostExplorerClient } from "../CostExplorerClient";
import type { CostExplorerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAnomalySubscriptions: (
  config: CostExplorerPaginationConfiguration,
  input: GetAnomalySubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAnomalySubscriptionsCommandOutput, NonNullable<GetAnomalySubscriptionsCommandOutput["AnomalySubscriptions"]>[number]> = createPaginator<
  CostExplorerPaginationConfiguration,
  GetAnomalySubscriptionsCommandInput,
  GetAnomalySubscriptionsCommandOutput,
  NonNullable<GetAnomalySubscriptionsCommandOutput["AnomalySubscriptions"]>[number]
>(CostExplorerClient, GetAnomalySubscriptionsCommand, "NextPageToken", "NextPageToken", "MaxResults", "AnomalySubscriptions");
