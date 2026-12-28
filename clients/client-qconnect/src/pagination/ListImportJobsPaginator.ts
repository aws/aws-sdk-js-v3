// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImportJobsCommand,
  ListImportJobsCommandInput,
  ListImportJobsCommandOutput,
} from "../commands/ListImportJobsCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImportJobs: (
  config: QConnectPaginationConfiguration,
  input: ListImportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImportJobsCommandOutput, NonNullable<ListImportJobsCommandOutput["importJobSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListImportJobsCommandInput,
  ListImportJobsCommandOutput,
  NonNullable<ListImportJobsCommandOutput["importJobSummaries"]>[number]
>(QConnectClient, ListImportJobsCommand, "nextToken", "nextToken", "maxResults", "importJobSummaries");
