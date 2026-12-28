// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListCollaborationMLInputChannelsCommand,
  ListCollaborationMLInputChannelsCommandInput,
  ListCollaborationMLInputChannelsCommandOutput,
} from "../commands/ListCollaborationMLInputChannelsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCollaborationMLInputChannels: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListCollaborationMLInputChannelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCollaborationMLInputChannelsCommandOutput, NonNullable<ListCollaborationMLInputChannelsCommandOutput["collaborationMLInputChannelsList"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListCollaborationMLInputChannelsCommandInput,
  ListCollaborationMLInputChannelsCommandOutput,
  NonNullable<ListCollaborationMLInputChannelsCommandOutput["collaborationMLInputChannelsList"]>[number]
>(CleanRoomsMLClient, ListCollaborationMLInputChannelsCommand, "nextToken", "nextToken", "maxResults", "collaborationMLInputChannelsList");
