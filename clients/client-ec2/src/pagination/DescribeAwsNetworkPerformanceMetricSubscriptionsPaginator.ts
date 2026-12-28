// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAwsNetworkPerformanceMetricSubscriptionsCommand,
  DescribeAwsNetworkPerformanceMetricSubscriptionsCommandInput,
  DescribeAwsNetworkPerformanceMetricSubscriptionsCommandOutput,
} from "../commands/DescribeAwsNetworkPerformanceMetricSubscriptionsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAwsNetworkPerformanceMetricSubscriptions: (
  config: EC2PaginationConfiguration,
  input: DescribeAwsNetworkPerformanceMetricSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAwsNetworkPerformanceMetricSubscriptionsCommandOutput, NonNullable<DescribeAwsNetworkPerformanceMetricSubscriptionsCommandOutput["Subscriptions"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeAwsNetworkPerformanceMetricSubscriptionsCommandInput,
  DescribeAwsNetworkPerformanceMetricSubscriptionsCommandOutput,
  NonNullable<DescribeAwsNetworkPerformanceMetricSubscriptionsCommandOutput["Subscriptions"]>[number]
>(EC2Client, DescribeAwsNetworkPerformanceMetricSubscriptionsCommand, "NextToken", "NextToken", "MaxResults", "Subscriptions");
