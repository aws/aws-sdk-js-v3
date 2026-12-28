// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BudgetsClient } from "../BudgetsClient";
import {
  DescribeBudgetSpendCommand,
  DescribeBudgetSpendCommandInput,
  DescribeBudgetSpendCommandOutput,
} from "../commands/DescribeBudgetSpendCommand";
import type { BudgetsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeBudgetSpend: (
  config: BudgetsPaginationConfiguration,
  input: DescribeBudgetSpendCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeBudgetSpendCommandOutput, NonNullable<DescribeBudgetSpendCommandOutput["SpendByGroup"]>[number]> = createPaginator<
  BudgetsPaginationConfiguration,
  DescribeBudgetSpendCommandInput,
  DescribeBudgetSpendCommandOutput,
  NonNullable<DescribeBudgetSpendCommandOutput["SpendByGroup"]>[number]
>(BudgetsClient, DescribeBudgetSpendCommand, "NextToken", "NextToken", "MaxResults", "SpendByGroup");
