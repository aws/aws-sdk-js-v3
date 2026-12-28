// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeUserGroupsCommand,
  DescribeUserGroupsCommandInput,
  DescribeUserGroupsCommandOutput,
} from "../commands/DescribeUserGroupsCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeUserGroups: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeUserGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeUserGroupsCommandOutput, NonNullable<DescribeUserGroupsCommandOutput["UserGroups"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeUserGroupsCommandInput,
  DescribeUserGroupsCommandOutput,
  NonNullable<DescribeUserGroupsCommandOutput["UserGroups"]>[number]
>(ElastiCacheClient, DescribeUserGroupsCommand, "Marker", "Marker", "MaxRecords", "UserGroups");
