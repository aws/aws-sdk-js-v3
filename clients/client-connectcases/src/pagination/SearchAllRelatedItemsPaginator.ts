// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchAllRelatedItemsCommand,
  SearchAllRelatedItemsCommandInput,
  SearchAllRelatedItemsCommandOutput,
} from "../commands/SearchAllRelatedItemsCommand";
import { ConnectCasesClient } from "../ConnectCasesClient";
import type { ConnectCasesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchAllRelatedItems: (
  config: ConnectCasesPaginationConfiguration,
  input: SearchAllRelatedItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchAllRelatedItemsCommandOutput, NonNullable<SearchAllRelatedItemsCommandOutput["relatedItems"]>[number]> = createPaginator<
  ConnectCasesPaginationConfiguration,
  SearchAllRelatedItemsCommandInput,
  SearchAllRelatedItemsCommandOutput,
  NonNullable<SearchAllRelatedItemsCommandOutput["relatedItems"]>[number]
>(ConnectCasesClient, SearchAllRelatedItemsCommand, "nextToken", "nextToken", "maxResults", "relatedItems");
