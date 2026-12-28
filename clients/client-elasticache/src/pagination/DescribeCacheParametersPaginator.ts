// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCacheParametersCommand,
  DescribeCacheParametersCommandInput,
  DescribeCacheParametersCommandOutput,
} from "../commands/DescribeCacheParametersCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCacheParameters: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeCacheParametersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCacheParametersCommandOutput, NonNullable<DescribeCacheParametersCommandOutput["Parameters"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeCacheParametersCommandInput,
  DescribeCacheParametersCommandOutput,
  NonNullable<DescribeCacheParametersCommandOutput["Parameters"]>[number]
>(ElastiCacheClient, DescribeCacheParametersCommand, "Marker", "Marker", "MaxRecords", "Parameters");
