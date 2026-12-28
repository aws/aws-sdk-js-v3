// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImportJobsCommand,
  ListImportJobsCommandInput,
  ListImportJobsCommandOutput,
} from "../commands/ListImportJobsCommand";
import { WisdomClient } from "../WisdomClient";
import type { WisdomPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImportJobs: (
  config: WisdomPaginationConfiguration,
  input: ListImportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImportJobsCommandOutput, NonNullable<ListImportJobsCommandOutput["importJobSummaries"]>[number]> = createPaginator<
  WisdomPaginationConfiguration,
  ListImportJobsCommandInput,
  ListImportJobsCommandOutput,
  NonNullable<ListImportJobsCommandOutput["importJobSummaries"]>[number]
>(WisdomClient, ListImportJobsCommand, "nextToken", "nextToken", "maxResults", "importJobSummaries");
