// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeGlobalClustersCommand,
  DescribeGlobalClustersCommandInput,
  DescribeGlobalClustersCommandOutput,
} from "../commands/DescribeGlobalClustersCommand";
import { NeptuneClient } from "../NeptuneClient";
import type { NeptunePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeGlobalClusters: (
  config: NeptunePaginationConfiguration,
  input: DescribeGlobalClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeGlobalClustersCommandOutput, NonNullable<DescribeGlobalClustersCommandOutput["GlobalClusters"]>[number]> = createPaginator<
  NeptunePaginationConfiguration,
  DescribeGlobalClustersCommandInput,
  DescribeGlobalClustersCommandOutput,
  NonNullable<DescribeGlobalClustersCommandOutput["GlobalClusters"]>[number]
>(NeptuneClient, DescribeGlobalClustersCommand, "Marker", "Marker", "MaxRecords", "GlobalClusters");
