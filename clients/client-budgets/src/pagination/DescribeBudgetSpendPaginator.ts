// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<DescribeBudgetSpendCommandOutput> = createPaginator<
  BudgetsPaginationConfiguration,
  DescribeBudgetSpendCommandInput,
  DescribeBudgetSpendCommandOutput
>(BudgetsClient, DescribeBudgetSpendCommand, "NextToken", "NextToken", "MaxResults");
