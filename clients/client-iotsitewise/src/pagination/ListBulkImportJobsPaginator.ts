// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBulkImportJobsCommand,
  ListBulkImportJobsCommandInput,
  ListBulkImportJobsCommandOutput,
} from "../commands/ListBulkImportJobsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBulkImportJobs: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListBulkImportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBulkImportJobsCommandOutput, NonNullable<ListBulkImportJobsCommandOutput["jobSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListBulkImportJobsCommandInput,
  ListBulkImportJobsCommandOutput,
  NonNullable<ListBulkImportJobsCommandOutput["jobSummaries"]>[number]
>(IoTSiteWiseClient, ListBulkImportJobsCommand, "nextToken", "nextToken", "maxResults", "jobSummaries");
