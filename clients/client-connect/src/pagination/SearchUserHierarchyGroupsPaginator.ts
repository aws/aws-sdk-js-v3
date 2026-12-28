// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchUserHierarchyGroupsCommand,
  SearchUserHierarchyGroupsCommandInput,
  SearchUserHierarchyGroupsCommandOutput,
} from "../commands/SearchUserHierarchyGroupsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchUserHierarchyGroups: (
  config: ConnectPaginationConfiguration,
  input: SearchUserHierarchyGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchUserHierarchyGroupsCommandOutput, NonNullable<SearchUserHierarchyGroupsCommandOutput["UserHierarchyGroups"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchUserHierarchyGroupsCommandInput,
  SearchUserHierarchyGroupsCommandOutput,
  NonNullable<SearchUserHierarchyGroupsCommandOutput["UserHierarchyGroups"]>[number]
>(ConnectClient, SearchUserHierarchyGroupsCommand, "NextToken", "NextToken", "MaxResults", "UserHierarchyGroups");
