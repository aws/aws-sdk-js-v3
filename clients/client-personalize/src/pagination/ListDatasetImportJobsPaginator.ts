// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetImportJobsCommand,
  ListDatasetImportJobsCommandInput,
  ListDatasetImportJobsCommandOutput,
} from "../commands/ListDatasetImportJobsCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasetImportJobs: (
  config: PersonalizePaginationConfiguration,
  input: ListDatasetImportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetImportJobsCommandOutput, NonNullable<ListDatasetImportJobsCommandOutput["datasetImportJobs"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListDatasetImportJobsCommandInput,
  ListDatasetImportJobsCommandOutput,
  NonNullable<ListDatasetImportJobsCommandOutput["datasetImportJobs"]>[number]
>(PersonalizeClient, ListDatasetImportJobsCommand, "nextToken", "nextToken", "maxResults", "datasetImportJobs");
