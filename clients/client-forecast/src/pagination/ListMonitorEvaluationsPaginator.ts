// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMonitorEvaluationsCommand,
  ListMonitorEvaluationsCommandInput,
  ListMonitorEvaluationsCommandOutput,
} from "../commands/ListMonitorEvaluationsCommand";
import { ForecastClient } from "../ForecastClient";
import type { ForecastPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMonitorEvaluations: (
  config: ForecastPaginationConfiguration,
  input: ListMonitorEvaluationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMonitorEvaluationsCommandOutput, NonNullable<ListMonitorEvaluationsCommandOutput["PredictorMonitorEvaluations"]>[number]> = createPaginator<
  ForecastPaginationConfiguration,
  ListMonitorEvaluationsCommandInput,
  ListMonitorEvaluationsCommandOutput,
  NonNullable<ListMonitorEvaluationsCommandOutput["PredictorMonitorEvaluations"]>[number]
>(ForecastClient, ListMonitorEvaluationsCommand, "NextToken", "NextToken", "MaxResults", "PredictorMonitorEvaluations");
