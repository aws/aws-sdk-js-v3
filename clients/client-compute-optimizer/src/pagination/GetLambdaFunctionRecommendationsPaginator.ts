// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetLambdaFunctionRecommendationsCommand,
  GetLambdaFunctionRecommendationsCommandInput,
  GetLambdaFunctionRecommendationsCommandOutput,
} from "../commands/GetLambdaFunctionRecommendationsCommand";
import { ComputeOptimizerClient } from "../ComputeOptimizerClient";
import type { ComputeOptimizerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetLambdaFunctionRecommendations: (
  config: ComputeOptimizerPaginationConfiguration,
  input: GetLambdaFunctionRecommendationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetLambdaFunctionRecommendationsCommandOutput, NonNullable<GetLambdaFunctionRecommendationsCommandOutput["lambdaFunctionRecommendations"]>[number]> = createPaginator<
  ComputeOptimizerPaginationConfiguration,
  GetLambdaFunctionRecommendationsCommandInput,
  GetLambdaFunctionRecommendationsCommandOutput,
  NonNullable<GetLambdaFunctionRecommendationsCommandOutput["lambdaFunctionRecommendations"]>[number]
>(ComputeOptimizerClient, GetLambdaFunctionRecommendationsCommand, "nextToken", "nextToken", "maxResults", "lambdaFunctionRecommendations");
