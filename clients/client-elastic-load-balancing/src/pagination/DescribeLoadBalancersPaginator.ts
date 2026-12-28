// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeLoadBalancersCommand,
  DescribeLoadBalancersCommandInput,
  DescribeLoadBalancersCommandOutput,
} from "../commands/DescribeLoadBalancersCommand";
import { ElasticLoadBalancingClient } from "../ElasticLoadBalancingClient";
import type { ElasticLoadBalancingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeLoadBalancers: (
  config: ElasticLoadBalancingPaginationConfiguration,
  input: DescribeLoadBalancersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeLoadBalancersCommandOutput, NonNullable<DescribeLoadBalancersCommandOutput["LoadBalancerDescriptions"]>[number]> = createPaginator<
  ElasticLoadBalancingPaginationConfiguration,
  DescribeLoadBalancersCommandInput,
  DescribeLoadBalancersCommandOutput,
  NonNullable<DescribeLoadBalancersCommandOutput["LoadBalancerDescriptions"]>[number]
>(ElasticLoadBalancingClient, DescribeLoadBalancersCommand, "Marker", "NextMarker", "", "LoadBalancerDescriptions");
