// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExplainabilityExportsCommand,
  ListExplainabilityExportsCommandInput,
  ListExplainabilityExportsCommandOutput,
} from "../commands/ListExplainabilityExportsCommand";
import { ForecastClient } from "../ForecastClient";
import type { ForecastPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExplainabilityExports: (
  config: ForecastPaginationConfiguration,
  input: ListExplainabilityExportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExplainabilityExportsCommandOutput, NonNullable<ListExplainabilityExportsCommandOutput["ExplainabilityExports"]>[number]> = createPaginator<
  ForecastPaginationConfiguration,
  ListExplainabilityExportsCommandInput,
  ListExplainabilityExportsCommandOutput,
  NonNullable<ListExplainabilityExportsCommandOutput["ExplainabilityExports"]>[number]
>(ForecastClient, ListExplainabilityExportsCommand, "NextToken", "NextToken", "MaxResults", "ExplainabilityExports");
