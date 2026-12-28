// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClusterVersionsCommand,
  DescribeClusterVersionsCommandInput,
  DescribeClusterVersionsCommandOutput,
} from "../commands/DescribeClusterVersionsCommand";
import { EKSClient } from "../EKSClient";
import type { EKSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClusterVersions: (
  config: EKSPaginationConfiguration,
  input: DescribeClusterVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClusterVersionsCommandOutput, NonNullable<DescribeClusterVersionsCommandOutput["clusterVersions"]>[number]> = createPaginator<
  EKSPaginationConfiguration,
  DescribeClusterVersionsCommandInput,
  DescribeClusterVersionsCommandOutput,
  NonNullable<DescribeClusterVersionsCommandOutput["clusterVersions"]>[number]
>(EKSClient, DescribeClusterVersionsCommand, "nextToken", "nextToken", "maxResults", "clusterVersions");
