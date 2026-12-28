// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMultiRegionClustersCommand,
  DescribeMultiRegionClustersCommandInput,
  DescribeMultiRegionClustersCommandOutput,
} from "../commands/DescribeMultiRegionClustersCommand";
import { MemoryDBClient } from "../MemoryDBClient";
import type { MemoryDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMultiRegionClusters: (
  config: MemoryDBPaginationConfiguration,
  input: DescribeMultiRegionClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMultiRegionClustersCommandOutput, NonNullable<DescribeMultiRegionClustersCommandOutput["MultiRegionClusters"]>[number]> = createPaginator<
  MemoryDBPaginationConfiguration,
  DescribeMultiRegionClustersCommandInput,
  DescribeMultiRegionClustersCommandOutput,
  NonNullable<DescribeMultiRegionClustersCommandOutput["MultiRegionClusters"]>[number]
>(MemoryDBClient, DescribeMultiRegionClustersCommand, "NextToken", "NextToken", "MaxResults", "MultiRegionClusters");
