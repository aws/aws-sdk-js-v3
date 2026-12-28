// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIngestionJobsCommand,
  ListIngestionJobsCommandInput,
  ListIngestionJobsCommandOutput,
} from "../commands/ListIngestionJobsCommand";
import { OpenSearchClient } from "../OpenSearchClient";
import type { OpenSearchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIngestionJobs: (
  config: OpenSearchPaginationConfiguration,
  input: ListIngestionJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIngestionJobsCommandOutput, NonNullable<ListIngestionJobsCommandOutput["IngestionJobSummaries"]>[number]> = createPaginator<
  OpenSearchPaginationConfiguration,
  ListIngestionJobsCommandInput,
  ListIngestionJobsCommandOutput,
  NonNullable<ListIngestionJobsCommandOutput["IngestionJobSummaries"]>[number]
>(OpenSearchClient, ListIngestionJobsCommand, "NextToken", "NextToken", "MaxResults", "IngestionJobSummaries");
