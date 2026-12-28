// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSdiSourcesCommand,
  ListSdiSourcesCommandInput,
  ListSdiSourcesCommandOutput,
} from "../commands/ListSdiSourcesCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSdiSources: (
  config: MediaLivePaginationConfiguration,
  input: ListSdiSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSdiSourcesCommandOutput, NonNullable<ListSdiSourcesCommandOutput["SdiSources"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListSdiSourcesCommandInput,
  ListSdiSourcesCommandOutput,
  NonNullable<ListSdiSourcesCommandOutput["SdiSources"]>[number]
>(MediaLiveClient, ListSdiSourcesCommand, "NextToken", "NextToken", "MaxResults", "SdiSources");
