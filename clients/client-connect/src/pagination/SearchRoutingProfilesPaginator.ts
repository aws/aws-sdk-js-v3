// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchRoutingProfilesCommand,
  SearchRoutingProfilesCommandInput,
  SearchRoutingProfilesCommandOutput,
} from "../commands/SearchRoutingProfilesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchRoutingProfiles: (
  config: ConnectPaginationConfiguration,
  input: SearchRoutingProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchRoutingProfilesCommandOutput, NonNullable<SearchRoutingProfilesCommandOutput["RoutingProfiles"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchRoutingProfilesCommandInput,
  SearchRoutingProfilesCommandOutput,
  NonNullable<SearchRoutingProfilesCommandOutput["RoutingProfiles"]>[number]
>(ConnectClient, SearchRoutingProfilesCommand, "NextToken", "NextToken", "MaxResults", "RoutingProfiles");
