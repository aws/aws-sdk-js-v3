// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodePipelineClient } from "../CodePipelineClient";
import {
  ListDeployActionExecutionTargetsCommand,
  ListDeployActionExecutionTargetsCommandInput,
  ListDeployActionExecutionTargetsCommandOutput,
} from "../commands/ListDeployActionExecutionTargetsCommand";
import type { CodePipelinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeployActionExecutionTargets: (
  config: CodePipelinePaginationConfiguration,
  input: ListDeployActionExecutionTargetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeployActionExecutionTargetsCommandOutput, NonNullable<ListDeployActionExecutionTargetsCommandOutput["targets"]>[number]> = createPaginator<
  CodePipelinePaginationConfiguration,
  ListDeployActionExecutionTargetsCommandInput,
  ListDeployActionExecutionTargetsCommandOutput,
  NonNullable<ListDeployActionExecutionTargetsCommandOutput["targets"]>[number]
>(CodePipelineClient, ListDeployActionExecutionTargetsCommand, "nextToken", "nextToken", "maxResults", "targets");
