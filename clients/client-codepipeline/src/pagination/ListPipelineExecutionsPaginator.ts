// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodePipelineClient } from "../CodePipelineClient";
import {
  ListPipelineExecutionsCommand,
  ListPipelineExecutionsCommandInput,
  ListPipelineExecutionsCommandOutput,
} from "../commands/ListPipelineExecutionsCommand";
import type { CodePipelinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPipelineExecutions: (
  config: CodePipelinePaginationConfiguration,
  input: ListPipelineExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPipelineExecutionsCommandOutput, NonNullable<ListPipelineExecutionsCommandOutput["pipelineExecutionSummaries"]>[number]> = createPaginator<
  CodePipelinePaginationConfiguration,
  ListPipelineExecutionsCommandInput,
  ListPipelineExecutionsCommandOutput,
  NonNullable<ListPipelineExecutionsCommandOutput["pipelineExecutionSummaries"]>[number]
>(CodePipelineClient, ListPipelineExecutionsCommand, "nextToken", "nextToken", "maxResults", "pipelineExecutionSummaries");
