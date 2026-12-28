// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCacheSecurityGroupsCommand,
  DescribeCacheSecurityGroupsCommandInput,
  DescribeCacheSecurityGroupsCommandOutput,
} from "../commands/DescribeCacheSecurityGroupsCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCacheSecurityGroups: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeCacheSecurityGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCacheSecurityGroupsCommandOutput, NonNullable<DescribeCacheSecurityGroupsCommandOutput["CacheSecurityGroups"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeCacheSecurityGroupsCommandInput,
  DescribeCacheSecurityGroupsCommandOutput,
  NonNullable<DescribeCacheSecurityGroupsCommandOutput["CacheSecurityGroups"]>[number]
>(ElastiCacheClient, DescribeCacheSecurityGroupsCommand, "Marker", "Marker", "MaxRecords", "CacheSecurityGroups");
