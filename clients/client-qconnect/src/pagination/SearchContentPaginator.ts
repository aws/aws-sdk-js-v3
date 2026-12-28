// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchContentCommand,
  SearchContentCommandInput,
  SearchContentCommandOutput,
} from "../commands/SearchContentCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchContent: (
  config: QConnectPaginationConfiguration,
  input: SearchContentCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchContentCommandOutput, NonNullable<SearchContentCommandOutput["contentSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  SearchContentCommandInput,
  SearchContentCommandOutput,
  NonNullable<SearchContentCommandOutput["contentSummaries"]>[number]
>(QConnectClient, SearchContentCommand, "nextToken", "nextToken", "maxResults", "contentSummaries");
