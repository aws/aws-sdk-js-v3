// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWhatIfAnalysesCommand,
  ListWhatIfAnalysesCommandInput,
  ListWhatIfAnalysesCommandOutput,
} from "../commands/ListWhatIfAnalysesCommand";
import { ForecastClient } from "../ForecastClient";
import type { ForecastPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWhatIfAnalyses: (
  config: ForecastPaginationConfiguration,
  input: ListWhatIfAnalysesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWhatIfAnalysesCommandOutput, NonNullable<ListWhatIfAnalysesCommandOutput["WhatIfAnalyses"]>[number]> = createPaginator<
  ForecastPaginationConfiguration,
  ListWhatIfAnalysesCommandInput,
  ListWhatIfAnalysesCommandOutput,
  NonNullable<ListWhatIfAnalysesCommandOutput["WhatIfAnalyses"]>[number]
>(ForecastClient, ListWhatIfAnalysesCommand, "NextToken", "NextToken", "MaxResults", "WhatIfAnalyses");
