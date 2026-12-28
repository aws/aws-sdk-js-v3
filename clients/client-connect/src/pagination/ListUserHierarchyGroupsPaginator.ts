// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListUserHierarchyGroupsCommand,
  ListUserHierarchyGroupsCommandInput,
  ListUserHierarchyGroupsCommandOutput,
} from "../commands/ListUserHierarchyGroupsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUserHierarchyGroups: (
  config: ConnectPaginationConfiguration,
  input: ListUserHierarchyGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUserHierarchyGroupsCommandOutput, NonNullable<ListUserHierarchyGroupsCommandOutput["UserHierarchyGroupSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListUserHierarchyGroupsCommandInput,
  ListUserHierarchyGroupsCommandOutput,
  NonNullable<ListUserHierarchyGroupsCommandOutput["UserHierarchyGroupSummaryList"]>[number]
>(ConnectClient, ListUserHierarchyGroupsCommand, "NextToken", "NextToken", "MaxResults", "UserHierarchyGroupSummaryList");
