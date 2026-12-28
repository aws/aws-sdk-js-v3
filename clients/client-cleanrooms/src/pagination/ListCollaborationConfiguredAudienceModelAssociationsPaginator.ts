// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListCollaborationConfiguredAudienceModelAssociationsCommand,
  ListCollaborationConfiguredAudienceModelAssociationsCommandInput,
  ListCollaborationConfiguredAudienceModelAssociationsCommandOutput,
} from "../commands/ListCollaborationConfiguredAudienceModelAssociationsCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCollaborationConfiguredAudienceModelAssociations: (
  config: CleanRoomsPaginationConfiguration,
  input: ListCollaborationConfiguredAudienceModelAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCollaborationConfiguredAudienceModelAssociationsCommandOutput, NonNullable<ListCollaborationConfiguredAudienceModelAssociationsCommandOutput["collaborationConfiguredAudienceModelAssociationSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListCollaborationConfiguredAudienceModelAssociationsCommandInput,
  ListCollaborationConfiguredAudienceModelAssociationsCommandOutput,
  NonNullable<ListCollaborationConfiguredAudienceModelAssociationsCommandOutput["collaborationConfiguredAudienceModelAssociationSummaries"]>[number]
>(CleanRoomsClient, ListCollaborationConfiguredAudienceModelAssociationsCommand, "nextToken", "nextToken", "maxResults", "collaborationConfiguredAudienceModelAssociationSummaries");
