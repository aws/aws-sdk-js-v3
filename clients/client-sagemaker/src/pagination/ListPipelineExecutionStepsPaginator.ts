// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPipelineExecutionStepsCommand,
  ListPipelineExecutionStepsCommandInput,
  ListPipelineExecutionStepsCommandOutput,
} from "../commands/ListPipelineExecutionStepsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPipelineExecutionSteps: (
  config: SageMakerPaginationConfiguration,
  input: ListPipelineExecutionStepsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPipelineExecutionStepsCommandOutput, NonNullable<ListPipelineExecutionStepsCommandOutput["PipelineExecutionSteps"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListPipelineExecutionStepsCommandInput,
  ListPipelineExecutionStepsCommandOutput,
  NonNullable<ListPipelineExecutionStepsCommandOutput["PipelineExecutionSteps"]>[number]
>(SageMakerClient, ListPipelineExecutionStepsCommand, "NextToken", "NextToken", "MaxResults", "PipelineExecutionSteps");
