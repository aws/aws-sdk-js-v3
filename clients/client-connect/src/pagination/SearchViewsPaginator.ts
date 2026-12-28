// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { SearchViewsCommand, SearchViewsCommandInput, SearchViewsCommandOutput } from "../commands/SearchViewsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchViews: (
  config: ConnectPaginationConfiguration,
  input: SearchViewsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchViewsCommandOutput, NonNullable<SearchViewsCommandOutput["Views"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchViewsCommandInput,
  SearchViewsCommandOutput,
  NonNullable<SearchViewsCommandOutput["Views"]>[number]
>(ConnectClient, SearchViewsCommand, "NextToken", "NextToken", "MaxResults", "Views");
