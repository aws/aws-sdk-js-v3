// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListChannelPlacementGroupsCommand,
  ListChannelPlacementGroupsCommandInput,
  ListChannelPlacementGroupsCommandOutput,
} from "../commands/ListChannelPlacementGroupsCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChannelPlacementGroups: (
  config: MediaLivePaginationConfiguration,
  input: ListChannelPlacementGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChannelPlacementGroupsCommandOutput, NonNullable<ListChannelPlacementGroupsCommandOutput["ChannelPlacementGroups"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListChannelPlacementGroupsCommandInput,
  ListChannelPlacementGroupsCommandOutput,
  NonNullable<ListChannelPlacementGroupsCommandOutput["ChannelPlacementGroups"]>[number]
>(MediaLiveClient, ListChannelPlacementGroupsCommand, "NextToken", "NextToken", "MaxResults", "ChannelPlacementGroups");
