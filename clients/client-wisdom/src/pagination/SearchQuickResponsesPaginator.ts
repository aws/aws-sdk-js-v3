// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchQuickResponsesCommand,
  SearchQuickResponsesCommandInput,
  SearchQuickResponsesCommandOutput,
} from "../commands/SearchQuickResponsesCommand";
import { WisdomClient } from "../WisdomClient";
import type { WisdomPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchQuickResponses: (
  config: WisdomPaginationConfiguration,
  input: SearchQuickResponsesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchQuickResponsesCommandOutput, NonNullable<SearchQuickResponsesCommandOutput["results"]>[number]> = createPaginator<
  WisdomPaginationConfiguration,
  SearchQuickResponsesCommandInput,
  SearchQuickResponsesCommandOutput,
  NonNullable<SearchQuickResponsesCommandOutput["results"]>[number]
>(WisdomClient, SearchQuickResponsesCommand, "nextToken", "nextToken", "maxResults", "results");
