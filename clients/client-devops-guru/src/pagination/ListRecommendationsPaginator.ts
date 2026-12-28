// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecommendationsCommand,
  ListRecommendationsCommandInput,
  ListRecommendationsCommandOutput,
} from "../commands/ListRecommendationsCommand";
import { DevOpsGuruClient } from "../DevOpsGuruClient";
import type { DevOpsGuruPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommendations: (
  config: DevOpsGuruPaginationConfiguration,
  input: ListRecommendationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommendationsCommandOutput, NonNullable<ListRecommendationsCommandOutput["Recommendations"]>[number]> = createPaginator<
  DevOpsGuruPaginationConfiguration,
  ListRecommendationsCommandInput,
  ListRecommendationsCommandOutput,
  NonNullable<ListRecommendationsCommandOutput["Recommendations"]>[number]
>(DevOpsGuruClient, ListRecommendationsCommand, "NextToken", "NextToken", "", "Recommendations");
