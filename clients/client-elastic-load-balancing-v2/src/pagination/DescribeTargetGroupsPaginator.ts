// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTargetGroupsCommand,
  DescribeTargetGroupsCommandInput,
  DescribeTargetGroupsCommandOutput,
} from "../commands/DescribeTargetGroupsCommand";
import { ElasticLoadBalancingV2Client } from "../ElasticLoadBalancingV2Client";
import type { ElasticLoadBalancingV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTargetGroups: (
  config: ElasticLoadBalancingV2PaginationConfiguration,
  input: DescribeTargetGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTargetGroupsCommandOutput, NonNullable<DescribeTargetGroupsCommandOutput["TargetGroups"]>[number]> = createPaginator<
  ElasticLoadBalancingV2PaginationConfiguration,
  DescribeTargetGroupsCommandInput,
  DescribeTargetGroupsCommandOutput,
  NonNullable<DescribeTargetGroupsCommandOutput["TargetGroups"]>[number]
>(ElasticLoadBalancingV2Client, DescribeTargetGroupsCommand, "Marker", "NextMarker", "", "TargetGroups");
