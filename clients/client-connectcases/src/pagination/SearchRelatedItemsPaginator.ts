// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchRelatedItemsCommand,
  SearchRelatedItemsCommandInput,
  SearchRelatedItemsCommandOutput,
} from "../commands/SearchRelatedItemsCommand";
import { ConnectCasesClient } from "../ConnectCasesClient";
import type { ConnectCasesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchRelatedItems: (
  config: ConnectCasesPaginationConfiguration,
  input: SearchRelatedItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchRelatedItemsCommandOutput, NonNullable<SearchRelatedItemsCommandOutput["relatedItems"]>[number]> = createPaginator<
  ConnectCasesPaginationConfiguration,
  SearchRelatedItemsCommandInput,
  SearchRelatedItemsCommandOutput,
  NonNullable<SearchRelatedItemsCommandOutput["relatedItems"]>[number]
>(ConnectCasesClient, SearchRelatedItemsCommand, "nextToken", "nextToken", "maxResults", "relatedItems");
