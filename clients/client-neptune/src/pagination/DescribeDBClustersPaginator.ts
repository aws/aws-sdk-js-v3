// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClustersCommand,
  DescribeDBClustersCommandInput,
  DescribeDBClustersCommandOutput,
} from "../commands/DescribeDBClustersCommand";
import { NeptuneClient } from "../NeptuneClient";
import type { NeptunePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusters: (
  config: NeptunePaginationConfiguration,
  input: DescribeDBClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClustersCommandOutput, NonNullable<DescribeDBClustersCommandOutput["DBClusters"]>[number]> = createPaginator<
  NeptunePaginationConfiguration,
  DescribeDBClustersCommandInput,
  DescribeDBClustersCommandOutput,
  NonNullable<DescribeDBClustersCommandOutput["DBClusters"]>[number]
>(NeptuneClient, DescribeDBClustersCommand, "Marker", "Marker", "MaxRecords", "DBClusters");
