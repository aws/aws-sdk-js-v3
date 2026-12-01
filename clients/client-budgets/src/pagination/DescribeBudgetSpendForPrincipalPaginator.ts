// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<DescribeBudgetSpendForPrincipalCommandOutput> = createPaginator<
  BudgetsPaginationConfiguration,
  DescribeBudgetSpendForPrincipalCommandInput,
  DescribeBudgetSpendForPrincipalCommandOutput
>(BudgetsClient, DescribeBudgetSpendForPrincipalCommand, "NextToken", "NextToken", "MaxResults");
