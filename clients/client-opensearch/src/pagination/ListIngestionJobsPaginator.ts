// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListIngestionJobsCommandOutput> = createPaginator<
  OpenSearchPaginationConfiguration,
  ListIngestionJobsCommandInput,
  ListIngestionJobsCommandOutput
>(OpenSearchClient, ListIngestionJobsCommand, "NextToken", "NextToken", "MaxResults");
