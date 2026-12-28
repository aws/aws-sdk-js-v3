// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetRightsizingRecommendationCommand,
  GetRightsizingRecommendationCommandInput,
  GetRightsizingRecommendationCommandOutput,
} from "../commands/GetRightsizingRecommendationCommand";
import { CostExplorerClient } from "../CostExplorerClient";
import type { CostExplorerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetRightsizingRecommendation: (
  config: CostExplorerPaginationConfiguration,
  input: GetRightsizingRecommendationCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetRightsizingRecommendationCommandOutput, NonNullable<GetRightsizingRecommendationCommandOutput["RightsizingRecommendations"]>[number]> = createPaginator<
  CostExplorerPaginationConfiguration,
  GetRightsizingRecommendationCommandInput,
  GetRightsizingRecommendationCommandOutput,
  NonNullable<GetRightsizingRecommendationCommandOutput["RightsizingRecommendations"]>[number]
>(CostExplorerClient, GetRightsizingRecommendationCommand, "NextPageToken", "NextPageToken", "PageSize", "RightsizingRecommendations");
