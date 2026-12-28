// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReservedCacheNodesOfferingsCommand,
  DescribeReservedCacheNodesOfferingsCommandInput,
  DescribeReservedCacheNodesOfferingsCommandOutput,
} from "../commands/DescribeReservedCacheNodesOfferingsCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReservedCacheNodesOfferings: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeReservedCacheNodesOfferingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReservedCacheNodesOfferingsCommandOutput, NonNullable<DescribeReservedCacheNodesOfferingsCommandOutput["ReservedCacheNodesOfferings"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeReservedCacheNodesOfferingsCommandInput,
  DescribeReservedCacheNodesOfferingsCommandOutput,
  NonNullable<DescribeReservedCacheNodesOfferingsCommandOutput["ReservedCacheNodesOfferings"]>[number]
>(ElastiCacheClient, DescribeReservedCacheNodesOfferingsCommand, "Marker", "Marker", "MaxRecords", "ReservedCacheNodesOfferings");
