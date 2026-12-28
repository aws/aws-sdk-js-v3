// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListCollaborationsCommand,
  ListCollaborationsCommandInput,
  ListCollaborationsCommandOutput,
} from "../commands/ListCollaborationsCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCollaborations: (
  config: CleanRoomsPaginationConfiguration,
  input: ListCollaborationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCollaborationsCommandOutput, NonNullable<ListCollaborationsCommandOutput["collaborationList"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListCollaborationsCommandInput,
  ListCollaborationsCommandOutput,
  NonNullable<ListCollaborationsCommandOutput["collaborationList"]>[number]
>(CleanRoomsClient, ListCollaborationsCommand, "nextToken", "nextToken", "maxResults", "collaborationList");
