// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWhatIfForecastsCommand,
  ListWhatIfForecastsCommandInput,
  ListWhatIfForecastsCommandOutput,
} from "../commands/ListWhatIfForecastsCommand";
import { ForecastClient } from "../ForecastClient";
import type { ForecastPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWhatIfForecasts: (
  config: ForecastPaginationConfiguration,
  input: ListWhatIfForecastsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWhatIfForecastsCommandOutput, NonNullable<ListWhatIfForecastsCommandOutput["WhatIfForecasts"]>[number]> = createPaginator<
  ForecastPaginationConfiguration,
  ListWhatIfForecastsCommandInput,
  ListWhatIfForecastsCommandOutput,
  NonNullable<ListWhatIfForecastsCommandOutput["WhatIfForecasts"]>[number]
>(ForecastClient, ListWhatIfForecastsCommand, "NextToken", "NextToken", "MaxResults", "WhatIfForecasts");
