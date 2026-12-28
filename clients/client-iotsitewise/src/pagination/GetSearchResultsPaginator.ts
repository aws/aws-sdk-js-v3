// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetSearchResultsCommand,
  GetSearchResultsCommandInput,
  GetSearchResultsCommandOutput,
} from "../commands/GetSearchResultsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetSearchResults: (
  config: IoTSiteWisePaginationConfiguration,
  input: GetSearchResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetSearchResultsCommandOutput, NonNullable<GetSearchResultsCommandOutput["searchResults"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  GetSearchResultsCommandInput,
  GetSearchResultsCommandOutput,
  NonNullable<GetSearchResultsCommandOutput["searchResults"]>[number]
>(IoTSiteWiseClient, GetSearchResultsCommand, "nextToken", "nextToken", "maxResults", "searchResults");
