// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { SearchCommand, SearchCommandInput, SearchCommandOutput } from "../commands/SearchCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearch: (
  config: DataZonePaginationConfiguration,
  input: SearchCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchCommandOutput, NonNullable<SearchCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  SearchCommandInput,
  SearchCommandOutput,
  NonNullable<SearchCommandOutput["items"]>[number]
>(DataZoneClient, SearchCommand, "nextToken", "nextToken", "maxResults", "items");
