// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BudgetsClient } from "../BudgetsClient";
import {
  DescribeBudgetsCommand,
  DescribeBudgetsCommandInput,
  DescribeBudgetsCommandOutput,
} from "../commands/DescribeBudgetsCommand";
import type { BudgetsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeBudgets: (
  config: BudgetsPaginationConfiguration,
  input: DescribeBudgetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeBudgetsCommandOutput, NonNullable<DescribeBudgetsCommandOutput["Budgets"]>[number]> = createPaginator<
  BudgetsPaginationConfiguration,
  DescribeBudgetsCommandInput,
  DescribeBudgetsCommandOutput,
  NonNullable<DescribeBudgetsCommandOutput["Budgets"]>[number]
>(BudgetsClient, DescribeBudgetsCommand, "NextToken", "NextToken", "MaxResults", "Budgets");
