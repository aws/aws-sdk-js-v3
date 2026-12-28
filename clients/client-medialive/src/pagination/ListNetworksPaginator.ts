// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworksCommand,
  ListNetworksCommandInput,
  ListNetworksCommandOutput,
} from "../commands/ListNetworksCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworks: (
  config: MediaLivePaginationConfiguration,
  input: ListNetworksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworksCommandOutput, NonNullable<ListNetworksCommandOutput["Networks"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListNetworksCommandInput,
  ListNetworksCommandOutput,
  NonNullable<ListNetworksCommandOutput["Networks"]>[number]
>(MediaLiveClient, ListNetworksCommand, "NextToken", "NextToken", "MaxResults", "Networks");
