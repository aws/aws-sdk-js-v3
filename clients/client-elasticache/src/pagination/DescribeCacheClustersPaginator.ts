// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCacheClustersCommand,
  DescribeCacheClustersCommandInput,
  DescribeCacheClustersCommandOutput,
} from "../commands/DescribeCacheClustersCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCacheClusters: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeCacheClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCacheClustersCommandOutput, NonNullable<DescribeCacheClustersCommandOutput["CacheClusters"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeCacheClustersCommandInput,
  DescribeCacheClustersCommandOutput,
  NonNullable<DescribeCacheClustersCommandOutput["CacheClusters"]>[number]
>(ElastiCacheClient, DescribeCacheClustersCommand, "Marker", "Marker", "MaxRecords", "CacheClusters");
