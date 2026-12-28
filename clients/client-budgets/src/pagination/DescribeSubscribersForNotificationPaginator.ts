// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BudgetsClient } from "../BudgetsClient";
import {
  DescribeSubscribersForNotificationCommand,
  DescribeSubscribersForNotificationCommandInput,
  DescribeSubscribersForNotificationCommandOutput,
} from "../commands/DescribeSubscribersForNotificationCommand";
import type { BudgetsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSubscribersForNotification: (
  config: BudgetsPaginationConfiguration,
  input: DescribeSubscribersForNotificationCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSubscribersForNotificationCommandOutput, NonNullable<DescribeSubscribersForNotificationCommandOutput["Subscribers"]>[number]> = createPaginator<
  BudgetsPaginationConfiguration,
  DescribeSubscribersForNotificationCommandInput,
  DescribeSubscribersForNotificationCommandOutput,
  NonNullable<DescribeSubscribersForNotificationCommandOutput["Subscribers"]>[number]
>(BudgetsClient, DescribeSubscribersForNotificationCommand, "NextToken", "NextToken", "MaxResults", "Subscribers");
