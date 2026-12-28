// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchGroupsCommand,
  SearchGroupsCommandInput,
  SearchGroupsCommandOutput,
} from "../commands/SearchGroupsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchGroups: (
  config: QuickSightPaginationConfiguration,
  input: SearchGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchGroupsCommandOutput, NonNullable<SearchGroupsCommandOutput["GroupList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  SearchGroupsCommandInput,
  SearchGroupsCommandOutput,
  NonNullable<SearchGroupsCommandOutput["GroupList"]>[number]
>(QuickSightClient, SearchGroupsCommand, "NextToken", "NextToken", "MaxResults", "GroupList");
