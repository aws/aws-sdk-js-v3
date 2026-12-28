// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListDatasetVersionsCommand,
  ListDatasetVersionsCommandInput,
  ListDatasetVersionsCommandOutput,
} from "../commands/ListDatasetVersionsCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasetVersions: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListDatasetVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetVersionsCommandOutput, NonNullable<ListDatasetVersionsCommandOutput["versions"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListDatasetVersionsCommandInput,
  ListDatasetVersionsCommandOutput,
  NonNullable<ListDatasetVersionsCommandOutput["versions"]>[number]
>(BedrockAgentCoreControlClient, ListDatasetVersionsCommand, "nextToken", "nextToken", "maxResults", "versions");
