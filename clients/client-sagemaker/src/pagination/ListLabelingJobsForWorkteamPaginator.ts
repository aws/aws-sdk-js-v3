// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLabelingJobsForWorkteamCommand,
  ListLabelingJobsForWorkteamCommandInput,
  ListLabelingJobsForWorkteamCommandOutput,
} from "../commands/ListLabelingJobsForWorkteamCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLabelingJobsForWorkteam: (
  config: SageMakerPaginationConfiguration,
  input: ListLabelingJobsForWorkteamCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLabelingJobsForWorkteamCommandOutput, NonNullable<ListLabelingJobsForWorkteamCommandOutput["LabelingJobSummaryList"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListLabelingJobsForWorkteamCommandInput,
  ListLabelingJobsForWorkteamCommandOutput,
  NonNullable<ListLabelingJobsForWorkteamCommandOutput["LabelingJobSummaryList"]>[number]
>(SageMakerClient, ListLabelingJobsForWorkteamCommand, "NextToken", "NextToken", "MaxResults", "LabelingJobSummaryList");
