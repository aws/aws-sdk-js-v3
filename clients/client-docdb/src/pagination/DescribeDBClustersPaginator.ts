// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClustersCommand,
  DescribeDBClustersCommandInput,
  DescribeDBClustersCommandOutput,
} from "../commands/DescribeDBClustersCommand";
import { DocDBClient } from "../DocDBClient";
import type { DocDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusters: (
  config: DocDBPaginationConfiguration,
  input: DescribeDBClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClustersCommandOutput, NonNullable<DescribeDBClustersCommandOutput["DBClusters"]>[number]> = createPaginator<
  DocDBPaginationConfiguration,
  DescribeDBClustersCommandInput,
  DescribeDBClustersCommandOutput,
  NonNullable<DescribeDBClustersCommandOutput["DBClusters"]>[number]
>(DocDBClient, DescribeDBClustersCommand, "Marker", "Marker", "MaxRecords", "DBClusters");
