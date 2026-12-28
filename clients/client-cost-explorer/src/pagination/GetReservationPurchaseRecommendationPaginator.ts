// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetReservationPurchaseRecommendationCommand,
  GetReservationPurchaseRecommendationCommandInput,
  GetReservationPurchaseRecommendationCommandOutput,
} from "../commands/GetReservationPurchaseRecommendationCommand";
import { CostExplorerClient } from "../CostExplorerClient";
import type { CostExplorerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetReservationPurchaseRecommendation: (
  config: CostExplorerPaginationConfiguration,
  input: GetReservationPurchaseRecommendationCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetReservationPurchaseRecommendationCommandOutput, NonNullable<GetReservationPurchaseRecommendationCommandOutput["Recommendations"]>[number]> = createPaginator<
  CostExplorerPaginationConfiguration,
  GetReservationPurchaseRecommendationCommandInput,
  GetReservationPurchaseRecommendationCommandOutput,
  NonNullable<GetReservationPurchaseRecommendationCommandOutput["Recommendations"]>[number]
>(CostExplorerClient, GetReservationPurchaseRecommendationCommand, "NextPageToken", "NextPageToken", "PageSize", "Recommendations");
