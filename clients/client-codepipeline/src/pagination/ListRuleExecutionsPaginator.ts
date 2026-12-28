// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodePipelineClient } from "../CodePipelineClient";
import {
  ListRuleExecutionsCommand,
  ListRuleExecutionsCommandInput,
  ListRuleExecutionsCommandOutput,
} from "../commands/ListRuleExecutionsCommand";
import type { CodePipelinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRuleExecutions: (
  config: CodePipelinePaginationConfiguration,
  input: ListRuleExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRuleExecutionsCommandOutput, NonNullable<ListRuleExecutionsCommandOutput["ruleExecutionDetails"]>[number]> = createPaginator<
  CodePipelinePaginationConfiguration,
  ListRuleExecutionsCommandInput,
  ListRuleExecutionsCommandOutput,
  NonNullable<ListRuleExecutionsCommandOutput["ruleExecutionDetails"]>[number]
>(CodePipelineClient, ListRuleExecutionsCommand, "nextToken", "nextToken", "maxResults", "ruleExecutionDetails");
