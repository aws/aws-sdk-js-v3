// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBlockedGuestUsersCommand,
  ListBlockedGuestUsersCommandInput,
  ListBlockedGuestUsersCommandOutput,
} from "../commands/ListBlockedGuestUsersCommand";
import { WickrClient } from "../WickrClient";
import type { WickrPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBlockedGuestUsers: (
  config: WickrPaginationConfiguration,
  input: ListBlockedGuestUsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBlockedGuestUsersCommandOutput, NonNullable<ListBlockedGuestUsersCommandOutput["blocklist"]>[number]> = createPaginator<
  WickrPaginationConfiguration,
  ListBlockedGuestUsersCommandInput,
  ListBlockedGuestUsersCommandOutput,
  NonNullable<ListBlockedGuestUsersCommandOutput["blocklist"]>[number]
>(WickrClient, ListBlockedGuestUsersCommand, "nextToken", "nextToken", "maxResults", "blocklist");
