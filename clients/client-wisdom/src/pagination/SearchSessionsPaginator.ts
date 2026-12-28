// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchSessionsCommand,
  SearchSessionsCommandInput,
  SearchSessionsCommandOutput,
} from "../commands/SearchSessionsCommand";
import { WisdomClient } from "../WisdomClient";
import type { WisdomPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchSessions: (
  config: WisdomPaginationConfiguration,
  input: SearchSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchSessionsCommandOutput, NonNullable<SearchSessionsCommandOutput["sessionSummaries"]>[number]> = createPaginator<
  WisdomPaginationConfiguration,
  SearchSessionsCommandInput,
  SearchSessionsCommandOutput,
  NonNullable<SearchSessionsCommandOutput["sessionSummaries"]>[number]
>(WisdomClient, SearchSessionsCommand, "nextToken", "nextToken", "maxResults", "sessionSummaries");
