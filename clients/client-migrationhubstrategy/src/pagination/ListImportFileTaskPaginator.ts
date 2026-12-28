// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImportFileTaskCommand,
  ListImportFileTaskCommandInput,
  ListImportFileTaskCommandOutput,
} from "../commands/ListImportFileTaskCommand";
import { MigrationHubStrategyClient } from "../MigrationHubStrategyClient";
import type { MigrationHubStrategyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImportFileTask: (
  config: MigrationHubStrategyPaginationConfiguration,
  input: ListImportFileTaskCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImportFileTaskCommandOutput, NonNullable<ListImportFileTaskCommandOutput["taskInfos"]>[number]> = createPaginator<
  MigrationHubStrategyPaginationConfiguration,
  ListImportFileTaskCommandInput,
  ListImportFileTaskCommandOutput,
  NonNullable<ListImportFileTaskCommandOutput["taskInfos"]>[number]
>(MigrationHubStrategyClient, ListImportFileTaskCommand, "nextToken", "nextToken", "maxResults", "taskInfos");
