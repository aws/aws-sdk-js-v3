// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeGlobalClustersCommand,
  DescribeGlobalClustersCommandInput,
  DescribeGlobalClustersCommandOutput,
} from "../commands/DescribeGlobalClustersCommand";
import { DocDBClient } from "../DocDBClient";
import type { DocDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeGlobalClusters: (
  config: DocDBPaginationConfiguration,
  input: DescribeGlobalClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeGlobalClustersCommandOutput, NonNullable<DescribeGlobalClustersCommandOutput["GlobalClusters"]>[number]> = createPaginator<
  DocDBPaginationConfiguration,
  DescribeGlobalClustersCommandInput,
  DescribeGlobalClustersCommandOutput,
  NonNullable<DescribeGlobalClustersCommandOutput["GlobalClusters"]>[number]
>(DocDBClient, DescribeGlobalClustersCommand, "Marker", "Marker", "MaxRecords", "GlobalClusters");
