// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import { ListMembersCommand, ListMembersCommandInput, ListMembersCommandOutput } from "../commands/ListMembersCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMembers: (
  config: CleanRoomsPaginationConfiguration,
  input: ListMembersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMembersCommandOutput, NonNullable<ListMembersCommandOutput["memberSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListMembersCommandInput,
  ListMembersCommandOutput,
  NonNullable<ListMembersCommandOutput["memberSummaries"]>[number]
>(CleanRoomsClient, ListMembersCommand, "nextToken", "nextToken", "maxResults", "memberSummaries");
