// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTransformJobsCommand,
  ListTransformJobsCommandInput,
  ListTransformJobsCommandOutput,
} from "../commands/ListTransformJobsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTransformJobs: (
  config: SageMakerPaginationConfiguration,
  input: ListTransformJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTransformJobsCommandOutput, NonNullable<ListTransformJobsCommandOutput["TransformJobSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListTransformJobsCommandInput,
  ListTransformJobsCommandOutput,
  NonNullable<ListTransformJobsCommandOutput["TransformJobSummaries"]>[number]
>(SageMakerClient, ListTransformJobsCommand, "NextToken", "NextToken", "MaxResults", "TransformJobSummaries");
