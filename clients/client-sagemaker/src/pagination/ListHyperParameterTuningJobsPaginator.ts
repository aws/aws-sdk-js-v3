// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListHyperParameterTuningJobsCommand,
  ListHyperParameterTuningJobsCommandInput,
  ListHyperParameterTuningJobsCommandOutput,
} from "../commands/ListHyperParameterTuningJobsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHyperParameterTuningJobs: (
  config: SageMakerPaginationConfiguration,
  input: ListHyperParameterTuningJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHyperParameterTuningJobsCommandOutput, NonNullable<ListHyperParameterTuningJobsCommandOutput["HyperParameterTuningJobSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListHyperParameterTuningJobsCommandInput,
  ListHyperParameterTuningJobsCommandOutput,
  NonNullable<ListHyperParameterTuningJobsCommandOutput["HyperParameterTuningJobSummaries"]>[number]
>(SageMakerClient, ListHyperParameterTuningJobsCommand, "NextToken", "NextToken", "MaxResults", "HyperParameterTuningJobSummaries");
