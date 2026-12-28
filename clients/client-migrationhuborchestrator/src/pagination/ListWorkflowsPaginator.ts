// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowsCommand,
  ListWorkflowsCommandInput,
  ListWorkflowsCommandOutput,
} from "../commands/ListWorkflowsCommand";
import { MigrationHubOrchestratorClient } from "../MigrationHubOrchestratorClient";
import type { MigrationHubOrchestratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflows: (
  config: MigrationHubOrchestratorPaginationConfiguration,
  input: ListWorkflowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowsCommandOutput, NonNullable<ListWorkflowsCommandOutput["migrationWorkflowSummary"]>[number]> = createPaginator<
  MigrationHubOrchestratorPaginationConfiguration,
  ListWorkflowsCommandInput,
  ListWorkflowsCommandOutput,
  NonNullable<ListWorkflowsCommandOutput["migrationWorkflowSummary"]>[number]
>(MigrationHubOrchestratorClient, ListWorkflowsCommand, "nextToken", "nextToken", "maxResults", "migrationWorkflowSummary");
