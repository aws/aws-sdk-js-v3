// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPipelineExecutionsCommand,
  ListPipelineExecutionsCommandInput,
  ListPipelineExecutionsCommandOutput,
} from "../commands/ListPipelineExecutionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPipelineExecutions: (
  config: SageMakerPaginationConfiguration,
  input: ListPipelineExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPipelineExecutionsCommandOutput, NonNullable<ListPipelineExecutionsCommandOutput["PipelineExecutionSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListPipelineExecutionsCommandInput,
  ListPipelineExecutionsCommandOutput,
  NonNullable<ListPipelineExecutionsCommandOutput["PipelineExecutionSummaries"]>[number]
>(SageMakerClient, ListPipelineExecutionsCommand, "NextToken", "NextToken", "MaxResults", "PipelineExecutionSummaries");
