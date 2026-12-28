// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClusterPeersCommand,
  DescribeClusterPeersCommandInput,
  DescribeClusterPeersCommandOutput,
} from "../commands/DescribeClusterPeersCommand";
import { FSxClient } from "../FSxClient";
import type { FSxPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClusterPeers: (
  config: FSxPaginationConfiguration,
  input: DescribeClusterPeersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClusterPeersCommandOutput, NonNullable<DescribeClusterPeersCommandOutput["ClusterPeers"]>[number]> = createPaginator<
  FSxPaginationConfiguration,
  DescribeClusterPeersCommandInput,
  DescribeClusterPeersCommandOutput,
  NonNullable<DescribeClusterPeersCommandOutput["ClusterPeers"]>[number]
>(FSxClient, DescribeClusterPeersCommand, "NextToken", "NextToken", "MaxResults", "ClusterPeers");
