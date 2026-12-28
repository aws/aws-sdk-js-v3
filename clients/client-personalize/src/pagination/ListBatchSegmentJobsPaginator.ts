// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBatchSegmentJobsCommand,
  ListBatchSegmentJobsCommandInput,
  ListBatchSegmentJobsCommandOutput,
} from "../commands/ListBatchSegmentJobsCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBatchSegmentJobs: (
  config: PersonalizePaginationConfiguration,
  input: ListBatchSegmentJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBatchSegmentJobsCommandOutput, NonNullable<ListBatchSegmentJobsCommandOutput["batchSegmentJobs"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListBatchSegmentJobsCommandInput,
  ListBatchSegmentJobsCommandOutput,
  NonNullable<ListBatchSegmentJobsCommandOutput["batchSegmentJobs"]>[number]
>(PersonalizeClient, ListBatchSegmentJobsCommand, "nextToken", "nextToken", "maxResults", "batchSegmentJobs");
