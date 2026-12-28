// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BudgetsClient } from "../BudgetsClient";
import {
  DescribeBudgetNotificationsForAccountCommand,
  DescribeBudgetNotificationsForAccountCommandInput,
  DescribeBudgetNotificationsForAccountCommandOutput,
} from "../commands/DescribeBudgetNotificationsForAccountCommand";
import type { BudgetsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeBudgetNotificationsForAccount: (
  config: BudgetsPaginationConfiguration,
  input: DescribeBudgetNotificationsForAccountCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeBudgetNotificationsForAccountCommandOutput, NonNullable<DescribeBudgetNotificationsForAccountCommandOutput["BudgetNotificationsForAccount"]>[number]> = createPaginator<
  BudgetsPaginationConfiguration,
  DescribeBudgetNotificationsForAccountCommandInput,
  DescribeBudgetNotificationsForAccountCommandOutput,
  NonNullable<DescribeBudgetNotificationsForAccountCommandOutput["BudgetNotificationsForAccount"]>[number]
>(BudgetsClient, DescribeBudgetNotificationsForAccountCommand, "NextToken", "NextToken", "MaxResults", "BudgetNotificationsForAccount");
