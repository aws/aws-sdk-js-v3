// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPipelineParametersForExecutionCommand,
  ListPipelineParametersForExecutionCommandInput,
  ListPipelineParametersForExecutionCommandOutput,
} from "../commands/ListPipelineParametersForExecutionCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPipelineParametersForExecution: (
  config: SageMakerPaginationConfiguration,
  input: ListPipelineParametersForExecutionCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPipelineParametersForExecutionCommandOutput, NonNullable<ListPipelineParametersForExecutionCommandOutput["PipelineParameters"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListPipelineParametersForExecutionCommandInput,
  ListPipelineParametersForExecutionCommandOutput,
  NonNullable<ListPipelineParametersForExecutionCommandOutput["PipelineParameters"]>[number]
>(SageMakerClient, ListPipelineParametersForExecutionCommand, "NextToken", "NextToken", "MaxResults", "PipelineParameters");
