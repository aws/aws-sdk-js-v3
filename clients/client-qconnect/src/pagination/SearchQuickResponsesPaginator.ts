// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchQuickResponsesCommand,
  SearchQuickResponsesCommandInput,
  SearchQuickResponsesCommandOutput,
} from "../commands/SearchQuickResponsesCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchQuickResponses: (
  config: QConnectPaginationConfiguration,
  input: SearchQuickResponsesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchQuickResponsesCommandOutput, NonNullable<SearchQuickResponsesCommandOutput["results"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  SearchQuickResponsesCommandInput,
  SearchQuickResponsesCommandOutput,
  NonNullable<SearchQuickResponsesCommandOutput["results"]>[number]
>(QConnectClient, SearchQuickResponsesCommand, "nextToken", "nextToken", "maxResults", "results");
