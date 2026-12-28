// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWhatIfForecastExportsCommand,
  ListWhatIfForecastExportsCommandInput,
  ListWhatIfForecastExportsCommandOutput,
} from "../commands/ListWhatIfForecastExportsCommand";
import { ForecastClient } from "../ForecastClient";
import type { ForecastPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWhatIfForecastExports: (
  config: ForecastPaginationConfiguration,
  input: ListWhatIfForecastExportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWhatIfForecastExportsCommandOutput, NonNullable<ListWhatIfForecastExportsCommandOutput["WhatIfForecastExports"]>[number]> = createPaginator<
  ForecastPaginationConfiguration,
  ListWhatIfForecastExportsCommandInput,
  ListWhatIfForecastExportsCommandOutput,
  NonNullable<ListWhatIfForecastExportsCommandOutput["WhatIfForecastExports"]>[number]
>(ForecastClient, ListWhatIfForecastExportsCommand, "NextToken", "NextToken", "MaxResults", "WhatIfForecastExports");
