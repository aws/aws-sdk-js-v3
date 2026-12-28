// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIdMappingJobsCommand,
  ListIdMappingJobsCommandInput,
  ListIdMappingJobsCommandOutput,
} from "../commands/ListIdMappingJobsCommand";
import { EntityResolutionClient } from "../EntityResolutionClient";
import type { EntityResolutionPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIdMappingJobs: (
  config: EntityResolutionPaginationConfiguration,
  input: ListIdMappingJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIdMappingJobsCommandOutput, NonNullable<ListIdMappingJobsCommandOutput["jobs"]>[number]> = createPaginator<
  EntityResolutionPaginationConfiguration,
  ListIdMappingJobsCommandInput,
  ListIdMappingJobsCommandOutput,
  NonNullable<ListIdMappingJobsCommandOutput["jobs"]>[number]
>(EntityResolutionClient, ListIdMappingJobsCommand, "nextToken", "nextToken", "maxResults", "jobs");
