// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExplainabilitiesCommand,
  ListExplainabilitiesCommandInput,
  ListExplainabilitiesCommandOutput,
} from "../commands/ListExplainabilitiesCommand";
import { ForecastClient } from "../ForecastClient";
import type { ForecastPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExplainabilities: (
  config: ForecastPaginationConfiguration,
  input: ListExplainabilitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExplainabilitiesCommandOutput, NonNullable<ListExplainabilitiesCommandOutput["Explainabilities"]>[number]> = createPaginator<
  ForecastPaginationConfiguration,
  ListExplainabilitiesCommandInput,
  ListExplainabilitiesCommandOutput,
  NonNullable<ListExplainabilitiesCommandOutput["Explainabilities"]>[number]
>(ForecastClient, ListExplainabilitiesCommand, "NextToken", "NextToken", "MaxResults", "Explainabilities");
