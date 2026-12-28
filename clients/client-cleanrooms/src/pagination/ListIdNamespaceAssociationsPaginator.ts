// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListIdNamespaceAssociationsCommand,
  ListIdNamespaceAssociationsCommandInput,
  ListIdNamespaceAssociationsCommandOutput,
} from "../commands/ListIdNamespaceAssociationsCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIdNamespaceAssociations: (
  config: CleanRoomsPaginationConfiguration,
  input: ListIdNamespaceAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIdNamespaceAssociationsCommandOutput, NonNullable<ListIdNamespaceAssociationsCommandOutput["idNamespaceAssociationSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListIdNamespaceAssociationsCommandInput,
  ListIdNamespaceAssociationsCommandOutput,
  NonNullable<ListIdNamespaceAssociationsCommandOutput["idNamespaceAssociationSummaries"]>[number]
>(CleanRoomsClient, ListIdNamespaceAssociationsCommand, "nextToken", "nextToken", "maxResults", "idNamespaceAssociationSummaries");
