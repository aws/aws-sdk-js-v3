// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListForecastsCommand,
  ListForecastsCommandInput,
  ListForecastsCommandOutput,
} from "../commands/ListForecastsCommand";
import { ForecastClient } from "../ForecastClient";
import type { ForecastPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListForecasts: (
  config: ForecastPaginationConfiguration,
  input: ListForecastsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListForecastsCommandOutput, NonNullable<ListForecastsCommandOutput["Forecasts"]>[number]> = createPaginator<
  ForecastPaginationConfiguration,
  ListForecastsCommandInput,
  ListForecastsCommandOutput,
  NonNullable<ListForecastsCommandOutput["Forecasts"]>[number]
>(ForecastClient, ListForecastsCommand, "NextToken", "NextToken", "MaxResults", "Forecasts");
