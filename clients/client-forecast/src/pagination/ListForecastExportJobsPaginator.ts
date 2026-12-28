// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListForecastExportJobsCommand,
  ListForecastExportJobsCommandInput,
  ListForecastExportJobsCommandOutput,
} from "../commands/ListForecastExportJobsCommand";
import { ForecastClient } from "../ForecastClient";
import type { ForecastPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListForecastExportJobs: (
  config: ForecastPaginationConfiguration,
  input: ListForecastExportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListForecastExportJobsCommandOutput, NonNullable<ListForecastExportJobsCommandOutput["ForecastExportJobs"]>[number]> = createPaginator<
  ForecastPaginationConfiguration,
  ListForecastExportJobsCommandInput,
  ListForecastExportJobsCommandOutput,
  NonNullable<ListForecastExportJobsCommandOutput["ForecastExportJobs"]>[number]
>(ForecastClient, ListForecastExportJobsCommand, "NextToken", "NextToken", "MaxResults", "ForecastExportJobs");
