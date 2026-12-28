// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListCollaborationIdNamespaceAssociationsCommand,
  ListCollaborationIdNamespaceAssociationsCommandInput,
  ListCollaborationIdNamespaceAssociationsCommandOutput,
} from "../commands/ListCollaborationIdNamespaceAssociationsCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCollaborationIdNamespaceAssociations: (
  config: CleanRoomsPaginationConfiguration,
  input: ListCollaborationIdNamespaceAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCollaborationIdNamespaceAssociationsCommandOutput, NonNullable<ListCollaborationIdNamespaceAssociationsCommandOutput["collaborationIdNamespaceAssociationSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListCollaborationIdNamespaceAssociationsCommandInput,
  ListCollaborationIdNamespaceAssociationsCommandOutput,
  NonNullable<ListCollaborationIdNamespaceAssociationsCommandOutput["collaborationIdNamespaceAssociationSummaries"]>[number]
>(CleanRoomsClient, ListCollaborationIdNamespaceAssociationsCommand, "nextToken", "nextToken", "maxResults", "collaborationIdNamespaceAssociationSummaries");
