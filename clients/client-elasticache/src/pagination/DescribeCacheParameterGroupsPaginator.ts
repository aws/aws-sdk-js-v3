// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCacheParameterGroupsCommand,
  DescribeCacheParameterGroupsCommandInput,
  DescribeCacheParameterGroupsCommandOutput,
} from "../commands/DescribeCacheParameterGroupsCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCacheParameterGroups: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeCacheParameterGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCacheParameterGroupsCommandOutput, NonNullable<DescribeCacheParameterGroupsCommandOutput["CacheParameterGroups"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeCacheParameterGroupsCommandInput,
  DescribeCacheParameterGroupsCommandOutput,
  NonNullable<DescribeCacheParameterGroupsCommandOutput["CacheParameterGroups"]>[number]
>(ElastiCacheClient, DescribeCacheParameterGroupsCommand, "Marker", "Marker", "MaxRecords", "CacheParameterGroups");
