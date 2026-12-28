// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchUserProfilesCommand,
  SearchUserProfilesCommandInput,
  SearchUserProfilesCommandOutput,
} from "../commands/SearchUserProfilesCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchUserProfiles: (
  config: DataZonePaginationConfiguration,
  input: SearchUserProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchUserProfilesCommandOutput, NonNullable<SearchUserProfilesCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  SearchUserProfilesCommandInput,
  SearchUserProfilesCommandOutput,
  NonNullable<SearchUserProfilesCommandOutput["items"]>[number]
>(DataZoneClient, SearchUserProfilesCommand, "nextToken", "nextToken", "maxResults", "items");
