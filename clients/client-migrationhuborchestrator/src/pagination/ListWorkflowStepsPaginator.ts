// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowStepsCommand,
  ListWorkflowStepsCommandInput,
  ListWorkflowStepsCommandOutput,
} from "../commands/ListWorkflowStepsCommand";
import { MigrationHubOrchestratorClient } from "../MigrationHubOrchestratorClient";
import type { MigrationHubOrchestratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflowSteps: (
  config: MigrationHubOrchestratorPaginationConfiguration,
  input: ListWorkflowStepsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowStepsCommandOutput, NonNullable<ListWorkflowStepsCommandOutput["workflowStepsSummary"]>[number]> = createPaginator<
  MigrationHubOrchestratorPaginationConfiguration,
  ListWorkflowStepsCommandInput,
  ListWorkflowStepsCommandOutput,
  NonNullable<ListWorkflowStepsCommandOutput["workflowStepsSummary"]>[number]
>(MigrationHubOrchestratorClient, ListWorkflowStepsCommand, "nextToken", "nextToken", "maxResults", "workflowStepsSummary");
