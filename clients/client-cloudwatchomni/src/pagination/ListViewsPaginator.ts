// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import { ListViewsCommand, ListViewsCommandInput, ListViewsCommandOutput } from "../commands/ListViewsCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListViews: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListViewsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListViewsCommandOutput, NonNullable<ListViewsCommandOutput["items"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListViewsCommandInput,
  ListViewsCommandOutput,
  NonNullable<ListViewsCommandOutput["items"]>[number]
>(CloudWatchOmniClient, ListViewsCommand, "nextToken", "nextToken", "maxResults", "items");
