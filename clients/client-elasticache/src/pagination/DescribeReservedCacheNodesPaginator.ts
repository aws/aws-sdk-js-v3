// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReservedCacheNodesCommand,
  DescribeReservedCacheNodesCommandInput,
  DescribeReservedCacheNodesCommandOutput,
} from "../commands/DescribeReservedCacheNodesCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReservedCacheNodes: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeReservedCacheNodesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReservedCacheNodesCommandOutput, NonNullable<DescribeReservedCacheNodesCommandOutput["ReservedCacheNodes"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeReservedCacheNodesCommandInput,
  DescribeReservedCacheNodesCommandOutput,
  NonNullable<DescribeReservedCacheNodesCommandOutput["ReservedCacheNodes"]>[number]
>(ElastiCacheClient, DescribeReservedCacheNodesCommand, "Marker", "Marker", "MaxRecords", "ReservedCacheNodes");
