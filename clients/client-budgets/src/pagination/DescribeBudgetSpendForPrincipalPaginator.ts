// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BudgetsClient } from "../BudgetsClient";
import {
  DescribeBudgetSpendForPrincipalCommand,
  DescribeBudgetSpendForPrincipalCommandInput,
  DescribeBudgetSpendForPrincipalCommandOutput,
} from "../commands/DescribeBudgetSpendForPrincipalCommand";
import type { BudgetsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeBudgetSpendForPrincipal: (
  config: BudgetsPaginationConfiguration,
  input: DescribeBudgetSpendForPrincipalCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeBudgetSpendForPrincipalCommandOutput, NonNullable<DescribeBudgetSpendForPrincipalCommandOutput["SpendByBudget"]>[number]> = createPaginator<
  BudgetsPaginationConfiguration,
  DescribeBudgetSpendForPrincipalCommandInput,
  DescribeBudgetSpendForPrincipalCommandOutput,
  NonNullable<DescribeBudgetSpendForPrincipalCommandOutput["SpendByBudget"]>[number]
>(BudgetsClient, DescribeBudgetSpendForPrincipalCommand, "NextToken", "NextToken", "MaxResults", "SpendByBudget");
