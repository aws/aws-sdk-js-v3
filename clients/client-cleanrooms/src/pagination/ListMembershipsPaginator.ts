// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListMembershipsCommand,
  ListMembershipsCommandInput,
  ListMembershipsCommandOutput,
} from "../commands/ListMembershipsCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMemberships: (
  config: CleanRoomsPaginationConfiguration,
  input: ListMembershipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMembershipsCommandOutput, NonNullable<ListMembershipsCommandOutput["membershipSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListMembershipsCommandInput,
  ListMembershipsCommandOutput,
  NonNullable<ListMembershipsCommandOutput["membershipSummaries"]>[number]
>(CleanRoomsClient, ListMembershipsCommand, "nextToken", "nextToken", "maxResults", "membershipSummaries");
