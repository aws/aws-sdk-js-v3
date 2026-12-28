// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetImportJobsCommand,
  ListDatasetImportJobsCommandInput,
  ListDatasetImportJobsCommandOutput,
} from "../commands/ListDatasetImportJobsCommand";
import { ForecastClient } from "../ForecastClient";
import type { ForecastPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasetImportJobs: (
  config: ForecastPaginationConfiguration,
  input: ListDatasetImportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetImportJobsCommandOutput, NonNullable<ListDatasetImportJobsCommandOutput["DatasetImportJobs"]>[number]> = createPaginator<
  ForecastPaginationConfiguration,
  ListDatasetImportJobsCommandInput,
  ListDatasetImportJobsCommandOutput,
  NonNullable<ListDatasetImportJobsCommandOutput["DatasetImportJobs"]>[number]
>(ForecastClient, ListDatasetImportJobsCommand, "NextToken", "NextToken", "MaxResults", "DatasetImportJobs");
