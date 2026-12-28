// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeGlobalReplicationGroupsCommand,
  DescribeGlobalReplicationGroupsCommandInput,
  DescribeGlobalReplicationGroupsCommandOutput,
} from "../commands/DescribeGlobalReplicationGroupsCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeGlobalReplicationGroups: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeGlobalReplicationGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeGlobalReplicationGroupsCommandOutput, NonNullable<DescribeGlobalReplicationGroupsCommandOutput["GlobalReplicationGroups"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeGlobalReplicationGroupsCommandInput,
  DescribeGlobalReplicationGroupsCommandOutput,
  NonNullable<DescribeGlobalReplicationGroupsCommandOutput["GlobalReplicationGroups"]>[number]
>(ElastiCacheClient, DescribeGlobalReplicationGroupsCommand, "Marker", "Marker", "MaxRecords", "GlobalReplicationGroups");
