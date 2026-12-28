// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowStepGroupsCommand,
  ListWorkflowStepGroupsCommandInput,
  ListWorkflowStepGroupsCommandOutput,
} from "../commands/ListWorkflowStepGroupsCommand";
import { MigrationHubOrchestratorClient } from "../MigrationHubOrchestratorClient";
import type { MigrationHubOrchestratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflowStepGroups: (
  config: MigrationHubOrchestratorPaginationConfiguration,
  input: ListWorkflowStepGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowStepGroupsCommandOutput, NonNullable<ListWorkflowStepGroupsCommandOutput["workflowStepGroupsSummary"]>[number]> = createPaginator<
  MigrationHubOrchestratorPaginationConfiguration,
  ListWorkflowStepGroupsCommandInput,
  ListWorkflowStepGroupsCommandOutput,
  NonNullable<ListWorkflowStepGroupsCommandOutput["workflowStepGroupsSummary"]>[number]
>(MigrationHubOrchestratorClient, ListWorkflowStepGroupsCommand, "nextToken", "nextToken", "maxResults", "workflowStepGroupsSummary");
