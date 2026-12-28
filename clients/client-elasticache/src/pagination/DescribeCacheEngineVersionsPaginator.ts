// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCacheEngineVersionsCommand,
  DescribeCacheEngineVersionsCommandInput,
  DescribeCacheEngineVersionsCommandOutput,
} from "../commands/DescribeCacheEngineVersionsCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCacheEngineVersions: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeCacheEngineVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCacheEngineVersionsCommandOutput, NonNullable<DescribeCacheEngineVersionsCommandOutput["CacheEngineVersions"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeCacheEngineVersionsCommandInput,
  DescribeCacheEngineVersionsCommandOutput,
  NonNullable<DescribeCacheEngineVersionsCommandOutput["CacheEngineVersions"]>[number]
>(ElastiCacheClient, DescribeCacheEngineVersionsCommand, "Marker", "Marker", "MaxRecords", "CacheEngineVersions");
