// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeGlobalClustersCommand,
  DescribeGlobalClustersCommandInput,
  DescribeGlobalClustersCommandOutput,
} from "../commands/DescribeGlobalClustersCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeGlobalClusters: (
  config: RDSPaginationConfiguration,
  input: DescribeGlobalClustersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeGlobalClustersCommandOutput, NonNullable<DescribeGlobalClustersCommandOutput["GlobalClusters"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeGlobalClustersCommandInput,
  DescribeGlobalClustersCommandOutput,
  NonNullable<DescribeGlobalClustersCommandOutput["GlobalClusters"]>[number]
>(RDSClient, DescribeGlobalClustersCommand, "Marker", "Marker", "MaxRecords", "GlobalClusters");
