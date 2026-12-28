// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchGroupProfilesCommand,
  SearchGroupProfilesCommandInput,
  SearchGroupProfilesCommandOutput,
} from "../commands/SearchGroupProfilesCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchGroupProfiles: (
  config: DataZonePaginationConfiguration,
  input: SearchGroupProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchGroupProfilesCommandOutput, NonNullable<SearchGroupProfilesCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  SearchGroupProfilesCommandInput,
  SearchGroupProfilesCommandOutput,
  NonNullable<SearchGroupProfilesCommandOutput["items"]>[number]
>(DataZoneClient, SearchGroupProfilesCommand, "nextToken", "nextToken", "maxResults", "items");
