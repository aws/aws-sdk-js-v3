// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListCollaborationChangeRequestsCommand,
  ListCollaborationChangeRequestsCommandInput,
  ListCollaborationChangeRequestsCommandOutput,
} from "../commands/ListCollaborationChangeRequestsCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCollaborationChangeRequests: (
  config: CleanRoomsPaginationConfiguration,
  input: ListCollaborationChangeRequestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCollaborationChangeRequestsCommandOutput, NonNullable<ListCollaborationChangeRequestsCommandOutput["collaborationChangeRequestSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListCollaborationChangeRequestsCommandInput,
  ListCollaborationChangeRequestsCommandOutput,
  NonNullable<ListCollaborationChangeRequestsCommandOutput["collaborationChangeRequestSummaries"]>[number]
>(CleanRoomsClient, ListCollaborationChangeRequestsCommand, "nextToken", "nextToken", "maxResults", "collaborationChangeRequestSummaries");
