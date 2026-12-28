// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClusterJobsCommand,
  ListClusterJobsCommandInput,
  ListClusterJobsCommandOutput,
} from "../commands/ListClusterJobsCommand";
import { SnowballClient } from "../SnowballClient";
import type { SnowballPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusterJobs: (
  config: SnowballPaginationConfiguration,
  input: ListClusterJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClusterJobsCommandOutput, NonNullable<ListClusterJobsCommandOutput["JobListEntries"]>[number]> = createPaginator<
  SnowballPaginationConfiguration,
  ListClusterJobsCommandInput,
  ListClusterJobsCommandOutput,
  NonNullable<ListClusterJobsCommandOutput["JobListEntries"]>[number]
>(SnowballClient, ListClusterJobsCommand, "NextToken", "NextToken", "MaxResults", "JobListEntries");
