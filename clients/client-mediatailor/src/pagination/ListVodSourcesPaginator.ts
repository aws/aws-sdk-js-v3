// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListVodSourcesCommand,
  ListVodSourcesCommandInput,
  ListVodSourcesCommandOutput,
} from "../commands/ListVodSourcesCommand";
import { MediaTailorClient } from "../MediaTailorClient";
import type { MediaTailorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVodSources: (
  config: MediaTailorPaginationConfiguration,
  input: ListVodSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVodSourcesCommandOutput, NonNullable<ListVodSourcesCommandOutput["Items"]>[number]> = createPaginator<
  MediaTailorPaginationConfiguration,
  ListVodSourcesCommandInput,
  ListVodSourcesCommandOutput,
  NonNullable<ListVodSourcesCommandOutput["Items"]>[number]
>(MediaTailorClient, ListVodSourcesCommand, "NextToken", "NextToken", "MaxResults", "Items");
