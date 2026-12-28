// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAIPromptVersionsCommand,
  ListAIPromptVersionsCommandInput,
  ListAIPromptVersionsCommandOutput,
} from "../commands/ListAIPromptVersionsCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAIPromptVersions: (
  config: QConnectPaginationConfiguration,
  input: ListAIPromptVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAIPromptVersionsCommandOutput, NonNullable<ListAIPromptVersionsCommandOutput["aiPromptVersionSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListAIPromptVersionsCommandInput,
  ListAIPromptVersionsCommandOutput,
  NonNullable<ListAIPromptVersionsCommandOutput["aiPromptVersionSummaries"]>[number]
>(QConnectClient, ListAIPromptVersionsCommand, "nextToken", "nextToken", "maxResults", "aiPromptVersionSummaries");
