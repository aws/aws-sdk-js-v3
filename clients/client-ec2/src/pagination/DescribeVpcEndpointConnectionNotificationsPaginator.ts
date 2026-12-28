// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVpcEndpointConnectionNotificationsCommand,
  DescribeVpcEndpointConnectionNotificationsCommandInput,
  DescribeVpcEndpointConnectionNotificationsCommandOutput,
} from "../commands/DescribeVpcEndpointConnectionNotificationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVpcEndpointConnectionNotifications: (
  config: EC2PaginationConfiguration,
  input: DescribeVpcEndpointConnectionNotificationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVpcEndpointConnectionNotificationsCommandOutput, NonNullable<DescribeVpcEndpointConnectionNotificationsCommandOutput["ConnectionNotificationSet"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVpcEndpointConnectionNotificationsCommandInput,
  DescribeVpcEndpointConnectionNotificationsCommandOutput,
  NonNullable<DescribeVpcEndpointConnectionNotificationsCommandOutput["ConnectionNotificationSet"]>[number]
>(EC2Client, DescribeVpcEndpointConnectionNotificationsCommand, "NextToken", "NextToken", "MaxResults", "ConnectionNotificationSet");
