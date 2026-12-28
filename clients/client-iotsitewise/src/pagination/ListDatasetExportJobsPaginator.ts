// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetExportJobsCommand,
  ListDatasetExportJobsCommandInput,
  ListDatasetExportJobsCommandOutput,
} from "../commands/ListDatasetExportJobsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasetExportJobs: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListDatasetExportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetExportJobsCommandOutput, NonNullable<ListDatasetExportJobsCommandOutput["jobs"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListDatasetExportJobsCommandInput,
  ListDatasetExportJobsCommandOutput,
  NonNullable<ListDatasetExportJobsCommandOutput["jobs"]>[number]
>(IoTSiteWiseClient, ListDatasetExportJobsCommand, "nextToken", "nextToken", "maxResults", "jobs");
