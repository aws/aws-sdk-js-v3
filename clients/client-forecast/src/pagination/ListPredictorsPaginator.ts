// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPredictorsCommand,
  ListPredictorsCommandInput,
  ListPredictorsCommandOutput,
} from "../commands/ListPredictorsCommand";
import { ForecastClient } from "../ForecastClient";
import type { ForecastPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPredictors: (
  config: ForecastPaginationConfiguration,
  input: ListPredictorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPredictorsCommandOutput, NonNullable<ListPredictorsCommandOutput["Predictors"]>[number]> = createPaginator<
  ForecastPaginationConfiguration,
  ListPredictorsCommandInput,
  ListPredictorsCommandOutput,
  NonNullable<ListPredictorsCommandOutput["Predictors"]>[number]
>(ForecastClient, ListPredictorsCommand, "NextToken", "NextToken", "MaxResults", "Predictors");
