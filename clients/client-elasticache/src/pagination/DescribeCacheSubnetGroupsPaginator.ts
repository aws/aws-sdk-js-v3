// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCacheSubnetGroupsCommand,
  DescribeCacheSubnetGroupsCommandInput,
  DescribeCacheSubnetGroupsCommandOutput,
} from "../commands/DescribeCacheSubnetGroupsCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCacheSubnetGroups: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeCacheSubnetGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCacheSubnetGroupsCommandOutput, NonNullable<DescribeCacheSubnetGroupsCommandOutput["CacheSubnetGroups"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeCacheSubnetGroupsCommandInput,
  DescribeCacheSubnetGroupsCommandOutput,
  NonNullable<DescribeCacheSubnetGroupsCommandOutput["CacheSubnetGroups"]>[number]
>(ElastiCacheClient, DescribeCacheSubnetGroupsCommand, "Marker", "Marker", "MaxRecords", "CacheSubnetGroups");
