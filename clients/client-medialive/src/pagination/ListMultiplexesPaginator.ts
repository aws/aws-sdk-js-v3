// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMultiplexesCommand,
  ListMultiplexesCommandInput,
  ListMultiplexesCommandOutput,
} from "../commands/ListMultiplexesCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMultiplexes: (
  config: MediaLivePaginationConfiguration,
  input: ListMultiplexesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMultiplexesCommandOutput, NonNullable<ListMultiplexesCommandOutput["Multiplexes"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListMultiplexesCommandInput,
  ListMultiplexesCommandOutput,
  NonNullable<ListMultiplexesCommandOutput["Multiplexes"]>[number]
>(MediaLiveClient, ListMultiplexesCommand, "NextToken", "NextToken", "MaxResults", "Multiplexes");
