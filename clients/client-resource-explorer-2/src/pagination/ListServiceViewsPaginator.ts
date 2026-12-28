// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServiceViewsCommand,
  ListServiceViewsCommandInput,
  ListServiceViewsCommandOutput,
} from "../commands/ListServiceViewsCommand";
import { ResourceExplorer2Client } from "../ResourceExplorer2Client";
import type { ResourceExplorer2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceViews: (
  config: ResourceExplorer2PaginationConfiguration,
  input: ListServiceViewsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceViewsCommandOutput, NonNullable<ListServiceViewsCommandOutput["ServiceViews"]>[number]> = createPaginator<
  ResourceExplorer2PaginationConfiguration,
  ListServiceViewsCommandInput,
  ListServiceViewsCommandOutput,
  NonNullable<ListServiceViewsCommandOutput["ServiceViews"]>[number]
>(ResourceExplorer2Client, ListServiceViewsCommand, "NextToken", "NextToken", "MaxResults", "ServiceViews");
