// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPlaybackConfigurationsCommand,
  ListPlaybackConfigurationsCommandInput,
  ListPlaybackConfigurationsCommandOutput,
} from "../commands/ListPlaybackConfigurationsCommand";
import { MediaTailorClient } from "../MediaTailorClient";
import type { MediaTailorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPlaybackConfigurations: (
  config: MediaTailorPaginationConfiguration,
  input: ListPlaybackConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPlaybackConfigurationsCommandOutput, NonNullable<ListPlaybackConfigurationsCommandOutput["Items"]>[number]> = createPaginator<
  MediaTailorPaginationConfiguration,
  ListPlaybackConfigurationsCommandInput,
  ListPlaybackConfigurationsCommandOutput,
  NonNullable<ListPlaybackConfigurationsCommandOutput["Items"]>[number]
>(MediaTailorClient, ListPlaybackConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "Items");
