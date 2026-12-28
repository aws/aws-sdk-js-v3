// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListConfiguredAudienceModelAssociationsCommand,
  ListConfiguredAudienceModelAssociationsCommandInput,
  ListConfiguredAudienceModelAssociationsCommandOutput,
} from "../commands/ListConfiguredAudienceModelAssociationsCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfiguredAudienceModelAssociations: (
  config: CleanRoomsPaginationConfiguration,
  input: ListConfiguredAudienceModelAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfiguredAudienceModelAssociationsCommandOutput, NonNullable<ListConfiguredAudienceModelAssociationsCommandOutput["configuredAudienceModelAssociationSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListConfiguredAudienceModelAssociationsCommandInput,
  ListConfiguredAudienceModelAssociationsCommandOutput,
  NonNullable<ListConfiguredAudienceModelAssociationsCommandOutput["configuredAudienceModelAssociationSummaries"]>[number]
>(CleanRoomsClient, ListConfiguredAudienceModelAssociationsCommand, "nextToken", "nextToken", "maxResults", "configuredAudienceModelAssociationSummaries");
