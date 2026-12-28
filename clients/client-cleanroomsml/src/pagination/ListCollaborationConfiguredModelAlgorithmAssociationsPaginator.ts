// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListCollaborationConfiguredModelAlgorithmAssociationsCommand,
  ListCollaborationConfiguredModelAlgorithmAssociationsCommandInput,
  ListCollaborationConfiguredModelAlgorithmAssociationsCommandOutput,
} from "../commands/ListCollaborationConfiguredModelAlgorithmAssociationsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCollaborationConfiguredModelAlgorithmAssociations: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListCollaborationConfiguredModelAlgorithmAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCollaborationConfiguredModelAlgorithmAssociationsCommandOutput, NonNullable<ListCollaborationConfiguredModelAlgorithmAssociationsCommandOutput["collaborationConfiguredModelAlgorithmAssociations"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListCollaborationConfiguredModelAlgorithmAssociationsCommandInput,
  ListCollaborationConfiguredModelAlgorithmAssociationsCommandOutput,
  NonNullable<ListCollaborationConfiguredModelAlgorithmAssociationsCommandOutput["collaborationConfiguredModelAlgorithmAssociations"]>[number]
>(CleanRoomsMLClient, ListCollaborationConfiguredModelAlgorithmAssociationsCommand, "nextToken", "nextToken", "maxResults", "collaborationConfiguredModelAlgorithmAssociations");
