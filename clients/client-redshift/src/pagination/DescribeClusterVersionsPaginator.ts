// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClusterVersionsCommand,
  DescribeClusterVersionsCommandInput,
  DescribeClusterVersionsCommandOutput,
} from "../commands/DescribeClusterVersionsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClusterVersions: (
  config: RedshiftPaginationConfiguration,
  input: DescribeClusterVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClusterVersionsCommandOutput, NonNullable<DescribeClusterVersionsCommandOutput["ClusterVersions"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeClusterVersionsCommandInput,
  DescribeClusterVersionsCommandOutput,
  NonNullable<DescribeClusterVersionsCommandOutput["ClusterVersions"]>[number]
>(RedshiftClient, DescribeClusterVersionsCommand, "Marker", "Marker", "MaxRecords", "ClusterVersions");
