// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRulesCommand,
  DescribeRulesCommandInput,
  DescribeRulesCommandOutput,
} from "../commands/DescribeRulesCommand";
import { ElasticLoadBalancingV2Client } from "../ElasticLoadBalancingV2Client";
import type { ElasticLoadBalancingV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRules: (
  config: ElasticLoadBalancingV2PaginationConfiguration,
  input: DescribeRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRulesCommandOutput, NonNullable<DescribeRulesCommandOutput["Rules"]>[number]> = createPaginator<
  ElasticLoadBalancingV2PaginationConfiguration,
  DescribeRulesCommandInput,
  DescribeRulesCommandOutput,
  NonNullable<DescribeRulesCommandOutput["Rules"]>[number]
>(ElasticLoadBalancingV2Client, DescribeRulesCommand, "Marker", "NextMarker", "", "Rules");
