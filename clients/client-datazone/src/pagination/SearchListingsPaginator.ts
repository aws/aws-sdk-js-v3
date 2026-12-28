// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchListingsCommand,
  SearchListingsCommandInput,
  SearchListingsCommandOutput,
} from "../commands/SearchListingsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchListings: (
  config: DataZonePaginationConfiguration,
  input: SearchListingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchListingsCommandOutput, NonNullable<SearchListingsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  SearchListingsCommandInput,
  SearchListingsCommandOutput,
  NonNullable<SearchListingsCommandOutput["items"]>[number]
>(DataZoneClient, SearchListingsCommand, "nextToken", "nextToken", "maxResults", "items");
