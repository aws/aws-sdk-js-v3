// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BudgetsClient } from "../BudgetsClient";
import {
  DescribeNotificationsForBudgetCommand,
  DescribeNotificationsForBudgetCommandInput,
  DescribeNotificationsForBudgetCommandOutput,
} from "../commands/DescribeNotificationsForBudgetCommand";
import type { BudgetsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeNotificationsForBudget: (
  config: BudgetsPaginationConfiguration,
  input: DescribeNotificationsForBudgetCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeNotificationsForBudgetCommandOutput, NonNullable<DescribeNotificationsForBudgetCommandOutput["Notifications"]>[number]> = createPaginator<
  BudgetsPaginationConfiguration,
  DescribeNotificationsForBudgetCommandInput,
  DescribeNotificationsForBudgetCommandOutput,
  NonNullable<DescribeNotificationsForBudgetCommandOutput["Notifications"]>[number]
>(BudgetsClient, DescribeNotificationsForBudgetCommand, "NextToken", "NextToken", "MaxResults", "Notifications");
