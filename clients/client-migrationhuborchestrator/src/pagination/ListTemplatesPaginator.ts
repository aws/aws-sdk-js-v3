// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTemplatesCommand,
  ListTemplatesCommandInput,
  ListTemplatesCommandOutput,
} from "../commands/ListTemplatesCommand";
import { MigrationHubOrchestratorClient } from "../MigrationHubOrchestratorClient";
import type { MigrationHubOrchestratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTemplates: (
  config: MigrationHubOrchestratorPaginationConfiguration,
  input: ListTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTemplatesCommandOutput, NonNullable<ListTemplatesCommandOutput["templateSummary"]>[number]> = createPaginator<
  MigrationHubOrchestratorPaginationConfiguration,
  ListTemplatesCommandInput,
  ListTemplatesCommandOutput,
  NonNullable<ListTemplatesCommandOutput["templateSummary"]>[number]
>(MigrationHubOrchestratorClient, ListTemplatesCommand, "nextToken", "nextToken", "maxResults", "templateSummary");
