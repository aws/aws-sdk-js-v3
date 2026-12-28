// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutoMLJobsCommand,
  ListAutoMLJobsCommandInput,
  ListAutoMLJobsCommandOutput,
} from "../commands/ListAutoMLJobsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutoMLJobs: (
  config: SageMakerPaginationConfiguration,
  input: ListAutoMLJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutoMLJobsCommandOutput, NonNullable<ListAutoMLJobsCommandOutput["AutoMLJobSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListAutoMLJobsCommandInput,
  ListAutoMLJobsCommandOutput,
  NonNullable<ListAutoMLJobsCommandOutput["AutoMLJobSummaries"]>[number]
>(SageMakerClient, ListAutoMLJobsCommand, "NextToken", "NextToken", "MaxResults", "AutoMLJobSummaries");
