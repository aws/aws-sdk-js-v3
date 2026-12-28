// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTemplateStepGroupsCommand,
  ListTemplateStepGroupsCommandInput,
  ListTemplateStepGroupsCommandOutput,
} from "../commands/ListTemplateStepGroupsCommand";
import { MigrationHubOrchestratorClient } from "../MigrationHubOrchestratorClient";
import type { MigrationHubOrchestratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTemplateStepGroups: (
  config: MigrationHubOrchestratorPaginationConfiguration,
  input: ListTemplateStepGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTemplateStepGroupsCommandOutput, NonNullable<ListTemplateStepGroupsCommandOutput["templateStepGroupSummary"]>[number]> = createPaginator<
  MigrationHubOrchestratorPaginationConfiguration,
  ListTemplateStepGroupsCommandInput,
  ListTemplateStepGroupsCommandOutput,
  NonNullable<ListTemplateStepGroupsCommandOutput["templateStepGroupSummary"]>[number]
>(MigrationHubOrchestratorClient, ListTemplateStepGroupsCommand, "nextToken", "nextToken", "maxResults", "templateStepGroupSummary");
