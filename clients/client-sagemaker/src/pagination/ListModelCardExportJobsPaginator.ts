// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListModelCardExportJobsCommand,
  ListModelCardExportJobsCommandInput,
  ListModelCardExportJobsCommandOutput,
} from "../commands/ListModelCardExportJobsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelCardExportJobs: (
  config: SageMakerPaginationConfiguration,
  input: ListModelCardExportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelCardExportJobsCommandOutput, NonNullable<ListModelCardExportJobsCommandOutput["ModelCardExportJobSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListModelCardExportJobsCommandInput,
  ListModelCardExportJobsCommandOutput,
  NonNullable<ListModelCardExportJobsCommandOutput["ModelCardExportJobSummaries"]>[number]
>(SageMakerClient, ListModelCardExportJobsCommand, "NextToken", "NextToken", "MaxResults", "ModelCardExportJobSummaries");
