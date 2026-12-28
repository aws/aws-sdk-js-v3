// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeListenersCommand,
  DescribeListenersCommandInput,
  DescribeListenersCommandOutput,
} from "../commands/DescribeListenersCommand";
import { ElasticLoadBalancingV2Client } from "../ElasticLoadBalancingV2Client";
import type { ElasticLoadBalancingV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeListeners: (
  config: ElasticLoadBalancingV2PaginationConfiguration,
  input: DescribeListenersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeListenersCommandOutput, NonNullable<DescribeListenersCommandOutput["Listeners"]>[number]> = createPaginator<
  ElasticLoadBalancingV2PaginationConfiguration,
  DescribeListenersCommandInput,
  DescribeListenersCommandOutput,
  NonNullable<DescribeListenersCommandOutput["Listeners"]>[number]
>(ElasticLoadBalancingV2Client, DescribeListenersCommand, "Marker", "NextMarker", "", "Listeners");
