// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGuestUsersCommand,
  ListGuestUsersCommandInput,
  ListGuestUsersCommandOutput,
} from "../commands/ListGuestUsersCommand";
import { WickrClient } from "../WickrClient";
import type { WickrPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGuestUsers: (
  config: WickrPaginationConfiguration,
  input: ListGuestUsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGuestUsersCommandOutput, NonNullable<ListGuestUsersCommandOutput["guestlist"]>[number]> = createPaginator<
  WickrPaginationConfiguration,
  ListGuestUsersCommandInput,
  ListGuestUsersCommandOutput,
  NonNullable<ListGuestUsersCommandOutput["guestlist"]>[number]
>(WickrClient, ListGuestUsersCommand, "nextToken", "nextToken", "maxResults", "guestlist");
