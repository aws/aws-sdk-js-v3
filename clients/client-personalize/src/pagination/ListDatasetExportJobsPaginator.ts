// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetExportJobsCommand,
  ListDatasetExportJobsCommandInput,
  ListDatasetExportJobsCommandOutput,
} from "../commands/ListDatasetExportJobsCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasetExportJobs: (
  config: PersonalizePaginationConfiguration,
  input: ListDatasetExportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetExportJobsCommandOutput, NonNullable<ListDatasetExportJobsCommandOutput["datasetExportJobs"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListDatasetExportJobsCommandInput,
  ListDatasetExportJobsCommandOutput,
  NonNullable<ListDatasetExportJobsCommandOutput["datasetExportJobs"]>[number]
>(PersonalizeClient, ListDatasetExportJobsCommand, "nextToken", "nextToken", "maxResults", "datasetExportJobs");
