// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLabelingJobsCommand,
  ListLabelingJobsCommandInput,
  ListLabelingJobsCommandOutput,
} from "../commands/ListLabelingJobsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLabelingJobs: (
  config: SageMakerPaginationConfiguration,
  input: ListLabelingJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLabelingJobsCommandOutput, NonNullable<ListLabelingJobsCommandOutput["LabelingJobSummaryList"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListLabelingJobsCommandInput,
  ListLabelingJobsCommandOutput,
  NonNullable<ListLabelingJobsCommandOutput["LabelingJobSummaryList"]>[number]
>(SageMakerClient, ListLabelingJobsCommand, "NextToken", "NextToken", "MaxResults", "LabelingJobSummaryList");
