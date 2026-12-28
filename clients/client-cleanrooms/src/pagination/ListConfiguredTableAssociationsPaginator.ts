// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListConfiguredTableAssociationsCommand,
  ListConfiguredTableAssociationsCommandInput,
  ListConfiguredTableAssociationsCommandOutput,
} from "../commands/ListConfiguredTableAssociationsCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfiguredTableAssociations: (
  config: CleanRoomsPaginationConfiguration,
  input: ListConfiguredTableAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfiguredTableAssociationsCommandOutput, NonNullable<ListConfiguredTableAssociationsCommandOutput["configuredTableAssociationSummaries"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListConfiguredTableAssociationsCommandInput,
  ListConfiguredTableAssociationsCommandOutput,
  NonNullable<ListConfiguredTableAssociationsCommandOutput["configuredTableAssociationSummaries"]>[number]
>(CleanRoomsClient, ListConfiguredTableAssociationsCommand, "nextToken", "nextToken", "maxResults", "configuredTableAssociationSummaries");
