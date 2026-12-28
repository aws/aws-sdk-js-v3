// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWatchlistsCommand,
  ListWatchlistsCommandInput,
  ListWatchlistsCommandOutput,
} from "../commands/ListWatchlistsCommand";
import { VoiceIDClient } from "../VoiceIDClient";
import type { VoiceIDPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWatchlists: (
  config: VoiceIDPaginationConfiguration,
  input: ListWatchlistsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWatchlistsCommandOutput, NonNullable<ListWatchlistsCommandOutput["WatchlistSummaries"]>[number]> = createPaginator<
  VoiceIDPaginationConfiguration,
  ListWatchlistsCommandInput,
  ListWatchlistsCommandOutput,
  NonNullable<ListWatchlistsCommandOutput["WatchlistSummaries"]>[number]
>(VoiceIDClient, ListWatchlistsCommand, "NextToken", "NextToken", "MaxResults", "WatchlistSummaries");
