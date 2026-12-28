// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListUserGroupsCommand,
  ListUserGroupsCommandInput,
  ListUserGroupsCommandOutput,
} from "../commands/ListUserGroupsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUserGroups: (
  config: QuickSightPaginationConfiguration,
  input: ListUserGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUserGroupsCommandOutput, NonNullable<ListUserGroupsCommandOutput["GroupList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListUserGroupsCommandInput,
  ListUserGroupsCommandOutput,
  NonNullable<ListUserGroupsCommandOutput["GroupList"]>[number]
>(QuickSightClient, ListUserGroupsCommand, "NextToken", "NextToken", "MaxResults", "GroupList");
