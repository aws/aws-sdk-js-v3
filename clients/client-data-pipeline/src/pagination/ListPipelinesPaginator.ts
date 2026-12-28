// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPipelinesCommand,
  ListPipelinesCommandInput,
  ListPipelinesCommandOutput,
} from "../commands/ListPipelinesCommand";
import { DataPipelineClient } from "../DataPipelineClient";
import type { DataPipelinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPipelines: (
  config: DataPipelinePaginationConfiguration,
  input: ListPipelinesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPipelinesCommandOutput, NonNullable<ListPipelinesCommandOutput["pipelineIdList"]>[number]> = createPaginator<
  DataPipelinePaginationConfiguration,
  ListPipelinesCommandInput,
  ListPipelinesCommandOutput,
  NonNullable<ListPipelinesCommandOutput["pipelineIdList"]>[number]
>(DataPipelineClient, ListPipelinesCommand, "marker", "marker", "", "pipelineIdList");
