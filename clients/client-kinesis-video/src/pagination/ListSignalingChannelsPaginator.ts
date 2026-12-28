// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSignalingChannelsCommand,
  ListSignalingChannelsCommandInput,
  ListSignalingChannelsCommandOutput,
} from "../commands/ListSignalingChannelsCommand";
import { KinesisVideoClient } from "../KinesisVideoClient";
import type { KinesisVideoPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSignalingChannels: (
  config: KinesisVideoPaginationConfiguration,
  input: ListSignalingChannelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSignalingChannelsCommandOutput, NonNullable<ListSignalingChannelsCommandOutput["ChannelInfoList"]>[number]> = createPaginator<
  KinesisVideoPaginationConfiguration,
  ListSignalingChannelsCommandInput,
  ListSignalingChannelsCommandOutput,
  NonNullable<ListSignalingChannelsCommandOutput["ChannelInfoList"]>[number]
>(KinesisVideoClient, ListSignalingChannelsCommand, "NextToken", "NextToken", "MaxResults", "ChannelInfoList");
