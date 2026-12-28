// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIngestionJobsCommand,
  ListIngestionJobsCommandInput,
  ListIngestionJobsCommandOutput,
} from "../commands/ListIngestionJobsCommand";
import { OpenSearchServerlessClient } from "../OpenSearchServerlessClient";
import type { OpenSearchServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIngestionJobs: (
  config: OpenSearchServerlessPaginationConfiguration,
  input: ListIngestionJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIngestionJobsCommandOutput, NonNullable<ListIngestionJobsCommandOutput["ingestionJobSummaries"]>[number]> = createPaginator<
  OpenSearchServerlessPaginationConfiguration,
  ListIngestionJobsCommandInput,
  ListIngestionJobsCommandOutput,
  NonNullable<ListIngestionJobsCommandOutput["ingestionJobSummaries"]>[number]
>(OpenSearchServerlessClient, ListIngestionJobsCommand, "nextToken", "nextToken", "", "ingestionJobSummaries");
