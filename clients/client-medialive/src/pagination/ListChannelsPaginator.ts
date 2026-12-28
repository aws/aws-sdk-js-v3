// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListChannelsCommand,
  ListChannelsCommandInput,
  ListChannelsCommandOutput,
} from "../commands/ListChannelsCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChannels: (
  config: MediaLivePaginationConfiguration,
  input: ListChannelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChannelsCommandOutput, NonNullable<ListChannelsCommandOutput["Channels"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListChannelsCommandInput,
  ListChannelsCommandOutput,
  NonNullable<ListChannelsCommandOutput["Channels"]>[number]
>(MediaLiveClient, ListChannelsCommand, "NextToken", "NextToken", "MaxResults", "Channels");
