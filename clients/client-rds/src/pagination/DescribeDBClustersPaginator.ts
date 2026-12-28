// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClustersCommand,
  DescribeDBClustersCommandInput,
  DescribeDBClustersCommandOutput,
} from "../commands/DescribeDBClustersCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusters: (
  config: RDSPaginationConfiguration,
  input: DescribeDBClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClustersCommandOutput, NonNullable<DescribeDBClustersCommandOutput["DBClusters"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClustersCommandInput,
  DescribeDBClustersCommandOutput,
  NonNullable<DescribeDBClustersCommandOutput["DBClusters"]>[number]
>(RDSClient, DescribeDBClustersCommand, "Marker", "Marker", "MaxRecords", "DBClusters");
