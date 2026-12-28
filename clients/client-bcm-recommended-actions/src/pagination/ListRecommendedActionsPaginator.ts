// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BCMRecommendedActionsClient } from "../BCMRecommendedActionsClient";
import {
  ListRecommendedActionsCommand,
  ListRecommendedActionsCommandInput,
  ListRecommendedActionsCommandOutput,
} from "../commands/ListRecommendedActionsCommand";
import type { BCMRecommendedActionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommendedActions: (
  config: BCMRecommendedActionsPaginationConfiguration,
  input: ListRecommendedActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommendedActionsCommandOutput, NonNullable<ListRecommendedActionsCommandOutput["recommendedActions"]>[number]> = createPaginator<
  BCMRecommendedActionsPaginationConfiguration,
  ListRecommendedActionsCommandInput,
  ListRecommendedActionsCommandOutput,
  NonNullable<ListRecommendedActionsCommandOutput["recommendedActions"]>[number]
>(BCMRecommendedActionsClient, ListRecommendedActionsCommand, "nextToken", "nextToken", "maxResults", "recommendedActions");
