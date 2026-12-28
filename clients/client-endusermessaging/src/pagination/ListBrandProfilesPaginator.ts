// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBrandProfilesCommand,
  ListBrandProfilesCommandInput,
  ListBrandProfilesCommandOutput,
} from "../commands/ListBrandProfilesCommand";
import { EndUserMessagingClient } from "../EndUserMessagingClient";
import type { EndUserMessagingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBrandProfiles: (
  config: EndUserMessagingPaginationConfiguration,
  input: ListBrandProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBrandProfilesCommandOutput, NonNullable<ListBrandProfilesCommandOutput["brandProfiles"]>[number]> = createPaginator<
  EndUserMessagingPaginationConfiguration,
  ListBrandProfilesCommandInput,
  ListBrandProfilesCommandOutput,
  NonNullable<ListBrandProfilesCommandOutput["brandProfiles"]>[number]
>(EndUserMessagingClient, ListBrandProfilesCommand, "nextToken", "nextToken", "maxResults", "brandProfiles");
