// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AutoScalingClient } from "../AutoScalingClient";
import {
  DescribeNotificationConfigurationsCommand,
  DescribeNotificationConfigurationsCommandInput,
  DescribeNotificationConfigurationsCommandOutput,
} from "../commands/DescribeNotificationConfigurationsCommand";
import type { AutoScalingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeNotificationConfigurations: (
  config: AutoScalingPaginationConfiguration,
  input: DescribeNotificationConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeNotificationConfigurationsCommandOutput, NonNullable<DescribeNotificationConfigurationsCommandOutput["NotificationConfigurations"]>[number]> = createPaginator<
  AutoScalingPaginationConfiguration,
  DescribeNotificationConfigurationsCommandInput,
  DescribeNotificationConfigurationsCommandOutput,
  NonNullable<DescribeNotificationConfigurationsCommandOutput["NotificationConfigurations"]>[number]
>(AutoScalingClient, DescribeNotificationConfigurationsCommand, "NextToken", "NextToken", "MaxRecords", "NotificationConfigurations");
