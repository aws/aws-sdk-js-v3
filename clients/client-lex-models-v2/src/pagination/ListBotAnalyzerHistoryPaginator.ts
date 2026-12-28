// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBotAnalyzerHistoryCommand,
  ListBotAnalyzerHistoryCommandInput,
  ListBotAnalyzerHistoryCommandOutput,
} from "../commands/ListBotAnalyzerHistoryCommand";
import { LexModelsV2Client } from "../LexModelsV2Client";
import type { LexModelsV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBotAnalyzerHistory: (
  config: LexModelsV2PaginationConfiguration,
  input: ListBotAnalyzerHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBotAnalyzerHistoryCommandOutput, NonNullable<ListBotAnalyzerHistoryCommandOutput["botAnalyzerHistoryList"]>[number]> = createPaginator<
  LexModelsV2PaginationConfiguration,
  ListBotAnalyzerHistoryCommandInput,
  ListBotAnalyzerHistoryCommandOutput,
  NonNullable<ListBotAnalyzerHistoryCommandOutput["botAnalyzerHistoryList"]>[number]
>(LexModelsV2Client, ListBotAnalyzerHistoryCommand, "nextToken", "nextToken", "maxResults", "botAnalyzerHistoryList");
