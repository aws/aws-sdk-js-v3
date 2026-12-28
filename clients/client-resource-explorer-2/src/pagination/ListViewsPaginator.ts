// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListViewsCommand, ListViewsCommandInput, ListViewsCommandOutput } from "../commands/ListViewsCommand";
import { ResourceExplorer2Client } from "../ResourceExplorer2Client";
import type { ResourceExplorer2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListViews: (
  config: ResourceExplorer2PaginationConfiguration,
  input: ListViewsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListViewsCommandOutput, NonNullable<ListViewsCommandOutput["Views"]>[number]> = createPaginator<
  ResourceExplorer2PaginationConfiguration,
  ListViewsCommandInput,
  ListViewsCommandOutput,
  NonNullable<ListViewsCommandOutput["Views"]>[number]
>(ResourceExplorer2Client, ListViewsCommand, "NextToken", "NextToken", "MaxResults", "Views");
