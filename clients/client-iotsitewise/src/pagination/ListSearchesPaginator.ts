// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSearchesCommand,
  ListSearchesCommandInput,
  ListSearchesCommandOutput,
} from "../commands/ListSearchesCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSearches: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListSearchesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSearchesCommandOutput, NonNullable<ListSearchesCommandOutput["searchSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListSearchesCommandInput,
  ListSearchesCommandOutput,
  NonNullable<ListSearchesCommandOutput["searchSummaries"]>[number]
>(IoTSiteWiseClient, ListSearchesCommand, "nextToken", "nextToken", "maxResults", "searchSummaries");
