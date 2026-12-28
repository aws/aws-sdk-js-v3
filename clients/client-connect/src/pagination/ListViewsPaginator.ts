// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListViewsCommand, ListViewsCommandInput, ListViewsCommandOutput } from "../commands/ListViewsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListViews: (
  config: ConnectPaginationConfiguration,
  input: ListViewsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListViewsCommandOutput, NonNullable<ListViewsCommandOutput["ViewsSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListViewsCommandInput,
  ListViewsCommandOutput,
  NonNullable<ListViewsCommandOutput["ViewsSummaryList"]>[number]
>(ConnectClient, ListViewsCommand, "NextToken", "NextToken", "MaxResults", "ViewsSummaryList");
