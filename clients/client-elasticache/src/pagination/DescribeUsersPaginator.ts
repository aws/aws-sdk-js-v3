// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeUsersCommand,
  DescribeUsersCommandInput,
  DescribeUsersCommandOutput,
} from "../commands/DescribeUsersCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeUsers: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeUsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeUsersCommandOutput, NonNullable<DescribeUsersCommandOutput["Users"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeUsersCommandInput,
  DescribeUsersCommandOutput,
  NonNullable<DescribeUsersCommandOutput["Users"]>[number]
>(ElastiCacheClient, DescribeUsersCommand, "Marker", "Marker", "MaxRecords", "Users");
