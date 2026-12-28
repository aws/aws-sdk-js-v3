// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchContentCommand,
  SearchContentCommandInput,
  SearchContentCommandOutput,
} from "../commands/SearchContentCommand";
import { WisdomClient } from "../WisdomClient";
import type { WisdomPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchContent: (
  config: WisdomPaginationConfiguration,
  input: SearchContentCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchContentCommandOutput, NonNullable<SearchContentCommandOutput["contentSummaries"]>[number]> = createPaginator<
  WisdomPaginationConfiguration,
  SearchContentCommandInput,
  SearchContentCommandOutput,
  NonNullable<SearchContentCommandOutput["contentSummaries"]>[number]
>(WisdomClient, SearchContentCommand, "nextToken", "nextToken", "maxResults", "contentSummaries");
