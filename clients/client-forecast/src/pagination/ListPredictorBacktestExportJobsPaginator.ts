// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPredictorBacktestExportJobsCommand,
  ListPredictorBacktestExportJobsCommandInput,
  ListPredictorBacktestExportJobsCommandOutput,
} from "../commands/ListPredictorBacktestExportJobsCommand";
import { ForecastClient } from "../ForecastClient";
import type { ForecastPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPredictorBacktestExportJobs: (
  config: ForecastPaginationConfiguration,
  input: ListPredictorBacktestExportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPredictorBacktestExportJobsCommandOutput, NonNullable<ListPredictorBacktestExportJobsCommandOutput["PredictorBacktestExportJobs"]>[number]> = createPaginator<
  ForecastPaginationConfiguration,
  ListPredictorBacktestExportJobsCommandInput,
  ListPredictorBacktestExportJobsCommandOutput,
  NonNullable<ListPredictorBacktestExportJobsCommandOutput["PredictorBacktestExportJobs"]>[number]
>(ForecastClient, ListPredictorBacktestExportJobsCommand, "NextToken", "NextToken", "MaxResults", "PredictorBacktestExportJobs");
