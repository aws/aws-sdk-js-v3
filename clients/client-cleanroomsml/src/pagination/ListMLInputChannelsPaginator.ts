// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListMLInputChannelsCommand,
  ListMLInputChannelsCommandInput,
  ListMLInputChannelsCommandOutput,
} from "../commands/ListMLInputChannelsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMLInputChannels: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListMLInputChannelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMLInputChannelsCommandOutput, NonNullable<ListMLInputChannelsCommandOutput["mlInputChannelsList"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListMLInputChannelsCommandInput,
  ListMLInputChannelsCommandOutput,
  NonNullable<ListMLInputChannelsCommandOutput["mlInputChannelsList"]>[number]
>(CleanRoomsMLClient, ListMLInputChannelsCommand, "nextToken", "nextToken", "maxResults", "mlInputChannelsList");
