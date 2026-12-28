// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListAutomatedReasoningPolicyBuildWorkflowsCommand,
  ListAutomatedReasoningPolicyBuildWorkflowsCommandInput,
  ListAutomatedReasoningPolicyBuildWorkflowsCommandOutput,
} from "../commands/ListAutomatedReasoningPolicyBuildWorkflowsCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutomatedReasoningPolicyBuildWorkflows: (
  config: BedrockPaginationConfiguration,
  input: ListAutomatedReasoningPolicyBuildWorkflowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutomatedReasoningPolicyBuildWorkflowsCommandOutput, NonNullable<ListAutomatedReasoningPolicyBuildWorkflowsCommandOutput["automatedReasoningPolicyBuildWorkflowSummaries"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListAutomatedReasoningPolicyBuildWorkflowsCommandInput,
  ListAutomatedReasoningPolicyBuildWorkflowsCommandOutput,
  NonNullable<ListAutomatedReasoningPolicyBuildWorkflowsCommandOutput["automatedReasoningPolicyBuildWorkflowSummaries"]>[number]
>(BedrockClient, ListAutomatedReasoningPolicyBuildWorkflowsCommand, "nextToken", "nextToken", "maxResults", "automatedReasoningPolicyBuildWorkflowSummaries");
