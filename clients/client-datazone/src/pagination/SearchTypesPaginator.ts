// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { SearchTypesCommand, SearchTypesCommandInput, SearchTypesCommandOutput } from "../commands/SearchTypesCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchTypes: (
  config: DataZonePaginationConfiguration,
  input: SearchTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchTypesCommandOutput, NonNullable<SearchTypesCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  SearchTypesCommandInput,
  SearchTypesCommandOutput,
  NonNullable<SearchTypesCommandOutput["items"]>[number]
>(DataZoneClient, SearchTypesCommand, "nextToken", "nextToken", "maxResults", "items");
