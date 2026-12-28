// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecommendedActionsCommand,
  ListRecommendedActionsCommandInput,
  ListRecommendedActionsCommandOutput,
} from "../commands/ListRecommendedActionsCommand";
import { ComputeOptimizerAutomationClient } from "../ComputeOptimizerAutomationClient";
import type { ComputeOptimizerAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommendedActions: (
  config: ComputeOptimizerAutomationPaginationConfiguration,
  input: ListRecommendedActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecommendedActionsCommandOutput, NonNullable<ListRecommendedActionsCommandOutput["recommendedActions"]>[number]> = createPaginator<
  ComputeOptimizerAutomationPaginationConfiguration,
  ListRecommendedActionsCommandInput,
  ListRecommendedActionsCommandOutput,
  NonNullable<ListRecommendedActionsCommandOutput["recommendedActions"]>[number]
>(ComputeOptimizerAutomationClient, ListRecommendedActionsCommand, "nextToken", "nextToken", "maxResults", "recommendedActions");
