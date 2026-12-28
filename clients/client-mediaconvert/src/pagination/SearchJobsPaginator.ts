// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { SearchJobsCommand, SearchJobsCommandInput, SearchJobsCommandOutput } from "../commands/SearchJobsCommand";
import { MediaConvertClient } from "../MediaConvertClient";
import type { MediaConvertPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchJobs: (
  config: MediaConvertPaginationConfiguration,
  input: SearchJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchJobsCommandOutput, NonNullable<SearchJobsCommandOutput["Jobs"]>[number]> = createPaginator<
  MediaConvertPaginationConfiguration,
  SearchJobsCommandInput,
  SearchJobsCommandOutput,
  NonNullable<SearchJobsCommandOutput["Jobs"]>[number]
>(MediaConvertClient, SearchJobsCommand, "NextToken", "NextToken", "MaxResults", "Jobs");
