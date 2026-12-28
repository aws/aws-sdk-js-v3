// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BraketClient } from "../BraketClient";
import { SearchJobsCommand, SearchJobsCommandInput, SearchJobsCommandOutput } from "../commands/SearchJobsCommand";
import type { BraketPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchJobs: (
  config: BraketPaginationConfiguration,
  input: SearchJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchJobsCommandOutput, NonNullable<SearchJobsCommandOutput["jobs"]>[number]> = createPaginator<
  BraketPaginationConfiguration,
  SearchJobsCommandInput,
  SearchJobsCommandOutput,
  NonNullable<SearchJobsCommandOutput["jobs"]>[number]
>(BraketClient, SearchJobsCommand, "nextToken", "nextToken", "maxResults", "jobs");
