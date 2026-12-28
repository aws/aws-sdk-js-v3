// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAIPromptsCommand,
  ListAIPromptsCommandInput,
  ListAIPromptsCommandOutput,
} from "../commands/ListAIPromptsCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAIPrompts: (
  config: QConnectPaginationConfiguration,
  input: ListAIPromptsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAIPromptsCommandOutput, NonNullable<ListAIPromptsCommandOutput["aiPromptSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListAIPromptsCommandInput,
  ListAIPromptsCommandOutput,
  NonNullable<ListAIPromptsCommandOutput["aiPromptSummaries"]>[number]
>(QConnectClient, ListAIPromptsCommand, "nextToken", "nextToken", "maxResults", "aiPromptSummaries");
