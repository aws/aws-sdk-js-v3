// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodePipelineClient } from "../CodePipelineClient";
import {
  ListPipelinesCommand,
  ListPipelinesCommandInput,
  ListPipelinesCommandOutput,
} from "../commands/ListPipelinesCommand";
import type { CodePipelinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPipelines: (
  config: CodePipelinePaginationConfiguration,
  input: ListPipelinesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPipelinesCommandOutput, NonNullable<ListPipelinesCommandOutput["pipelines"]>[number]> = createPaginator<
  CodePipelinePaginationConfiguration,
  ListPipelinesCommandInput,
  ListPipelinesCommandOutput,
  NonNullable<ListPipelinesCommandOutput["pipelines"]>[number]
>(CodePipelineClient, ListPipelinesCommand, "nextToken", "nextToken", "maxResults", "pipelines");
