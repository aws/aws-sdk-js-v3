// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedViewsCommand,
  ListManagedViewsCommandInput,
  ListManagedViewsCommandOutput,
} from "../commands/ListManagedViewsCommand";
import { ResourceExplorer2Client } from "../ResourceExplorer2Client";
import type { ResourceExplorer2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedViews: (
  config: ResourceExplorer2PaginationConfiguration,
  input: ListManagedViewsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedViewsCommandOutput, NonNullable<ListManagedViewsCommandOutput["ManagedViews"]>[number]> = createPaginator<
  ResourceExplorer2PaginationConfiguration,
  ListManagedViewsCommandInput,
  ListManagedViewsCommandOutput,
  NonNullable<ListManagedViewsCommandOutput["ManagedViews"]>[number]
>(ResourceExplorer2Client, ListManagedViewsCommand, "NextToken", "NextToken", "MaxResults", "ManagedViews");
