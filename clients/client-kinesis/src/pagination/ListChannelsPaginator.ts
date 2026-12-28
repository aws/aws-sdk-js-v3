// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListChannelsCommand,
  ListChannelsCommandInput,
  ListChannelsCommandOutput,
} from "../commands/ListChannelsCommand";
import { KinesisClient } from "../KinesisClient";
import type { KinesisPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChannels: (
  config: KinesisPaginationConfiguration,
  input: ListChannelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChannelsCommandOutput, NonNullable<ListChannelsCommandOutput["ChannelSummaries"]>[number]> = createPaginator<
  KinesisPaginationConfiguration,
  ListChannelsCommandInput,
  ListChannelsCommandOutput,
  NonNullable<ListChannelsCommandOutput["ChannelSummaries"]>[number]
>(KinesisClient, ListChannelsCommand, "NextToken", "NextToken", "MaxResults", "ChannelSummaries");
