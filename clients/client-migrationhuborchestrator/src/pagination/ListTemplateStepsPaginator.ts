// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTemplateStepsCommand,
  ListTemplateStepsCommandInput,
  ListTemplateStepsCommandOutput,
} from "../commands/ListTemplateStepsCommand";
import { MigrationHubOrchestratorClient } from "../MigrationHubOrchestratorClient";
import type { MigrationHubOrchestratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTemplateSteps: (
  config: MigrationHubOrchestratorPaginationConfiguration,
  input: ListTemplateStepsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTemplateStepsCommandOutput, NonNullable<ListTemplateStepsCommandOutput["templateStepSummaryList"]>[number]> = createPaginator<
  MigrationHubOrchestratorPaginationConfiguration,
  ListTemplateStepsCommandInput,
  ListTemplateStepsCommandOutput,
  NonNullable<ListTemplateStepsCommandOutput["templateStepSummaryList"]>[number]
>(MigrationHubOrchestratorClient, ListTemplateStepsCommand, "nextToken", "nextToken", "maxResults", "templateStepSummaryList");
