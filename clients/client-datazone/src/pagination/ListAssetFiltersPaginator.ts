// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssetFiltersCommand,
  ListAssetFiltersCommandInput,
  ListAssetFiltersCommandOutput,
} from "../commands/ListAssetFiltersCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssetFilters: (
  config: DataZonePaginationConfiguration,
  input: ListAssetFiltersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetFiltersCommandOutput, NonNullable<ListAssetFiltersCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListAssetFiltersCommandInput,
  ListAssetFiltersCommandOutput,
  NonNullable<ListAssetFiltersCommandOutput["items"]>[number]
>(DataZoneClient, ListAssetFiltersCommand, "nextToken", "nextToken", "maxResults", "items");
