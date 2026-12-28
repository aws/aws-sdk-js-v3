// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLiveSourcesCommand,
  ListLiveSourcesCommandInput,
  ListLiveSourcesCommandOutput,
} from "../commands/ListLiveSourcesCommand";
import { MediaTailorClient } from "../MediaTailorClient";
import type { MediaTailorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLiveSources: (
  config: MediaTailorPaginationConfiguration,
  input: ListLiveSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLiveSourcesCommandOutput, NonNullable<ListLiveSourcesCommandOutput["Items"]>[number]> = createPaginator<
  MediaTailorPaginationConfiguration,
  ListLiveSourcesCommandInput,
  ListLiveSourcesCommandOutput,
  NonNullable<ListLiveSourcesCommandOutput["Items"]>[number]
>(MediaTailorClient, ListLiveSourcesCommand, "NextToken", "NextToken", "MaxResults", "Items");
