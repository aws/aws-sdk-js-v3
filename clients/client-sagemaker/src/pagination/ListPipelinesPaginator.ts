// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPipelinesCommand,
  ListPipelinesCommandInput,
  ListPipelinesCommandOutput,
} from "../commands/ListPipelinesCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPipelines: (
  config: SageMakerPaginationConfiguration,
  input: ListPipelinesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPipelinesCommandOutput, NonNullable<ListPipelinesCommandOutput["PipelineSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListPipelinesCommandInput,
  ListPipelinesCommandOutput,
  NonNullable<ListPipelinesCommandOutput["PipelineSummaries"]>[number]
>(SageMakerClient, ListPipelinesCommand, "NextToken", "NextToken", "MaxResults", "PipelineSummaries");
