// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodePipelineClient } from "../CodePipelineClient";
import {
  ListActionExecutionsCommand,
  ListActionExecutionsCommandInput,
  ListActionExecutionsCommandOutput,
} from "../commands/ListActionExecutionsCommand";
import type { CodePipelinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListActionExecutions: (
  config: CodePipelinePaginationConfiguration,
  input: ListActionExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListActionExecutionsCommandOutput, NonNullable<ListActionExecutionsCommandOutput["actionExecutionDetails"]>[number]> = createPaginator<
  CodePipelinePaginationConfiguration,
  ListActionExecutionsCommandInput,
  ListActionExecutionsCommandOutput,
  NonNullable<ListActionExecutionsCommandOutput["actionExecutionDetails"]>[number]
>(CodePipelineClient, ListActionExecutionsCommand, "nextToken", "nextToken", "maxResults", "actionExecutionDetails");
