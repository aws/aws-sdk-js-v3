// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAccountLimitsCommand,
  DescribeAccountLimitsCommandInput,
  DescribeAccountLimitsCommandOutput,
} from "../commands/DescribeAccountLimitsCommand";
import { ElasticLoadBalancingV2Client } from "../ElasticLoadBalancingV2Client";
import type { ElasticLoadBalancingV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAccountLimits: (
  config: ElasticLoadBalancingV2PaginationConfiguration,
  input: DescribeAccountLimitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAccountLimitsCommandOutput, NonNullable<DescribeAccountLimitsCommandOutput["Limits"]>[number]> = createPaginator<
  ElasticLoadBalancingV2PaginationConfiguration,
  DescribeAccountLimitsCommandInput,
  DescribeAccountLimitsCommandOutput,
  NonNullable<DescribeAccountLimitsCommandOutput["Limits"]>[number]
>(ElasticLoadBalancingV2Client, DescribeAccountLimitsCommand, "Marker", "NextMarker", "", "Limits");
