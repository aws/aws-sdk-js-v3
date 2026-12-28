// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMatchingJobsCommand,
  ListMatchingJobsCommandInput,
  ListMatchingJobsCommandOutput,
} from "../commands/ListMatchingJobsCommand";
import { EntityResolutionClient } from "../EntityResolutionClient";
import type { EntityResolutionPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMatchingJobs: (
  config: EntityResolutionPaginationConfiguration,
  input: ListMatchingJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMatchingJobsCommandOutput, NonNullable<ListMatchingJobsCommandOutput["jobs"]>[number]> = createPaginator<
  EntityResolutionPaginationConfiguration,
  ListMatchingJobsCommandInput,
  ListMatchingJobsCommandOutput,
  NonNullable<ListMatchingJobsCommandOutput["jobs"]>[number]
>(EntityResolutionClient, ListMatchingJobsCommand, "nextToken", "nextToken", "maxResults", "jobs");
