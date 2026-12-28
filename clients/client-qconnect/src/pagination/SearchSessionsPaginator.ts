// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchSessionsCommand,
  SearchSessionsCommandInput,
  SearchSessionsCommandOutput,
} from "../commands/SearchSessionsCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchSessions: (
  config: QConnectPaginationConfiguration,
  input: SearchSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchSessionsCommandOutput, NonNullable<SearchSessionsCommandOutput["sessionSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  SearchSessionsCommandInput,
  SearchSessionsCommandOutput,
  NonNullable<SearchSessionsCommandOutput["sessionSummaries"]>[number]
>(QConnectClient, SearchSessionsCommand, "nextToken", "nextToken", "maxResults", "sessionSummaries");
