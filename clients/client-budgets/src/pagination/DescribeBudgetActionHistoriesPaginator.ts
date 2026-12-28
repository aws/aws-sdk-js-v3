// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BudgetsClient } from "../BudgetsClient";
import {
  DescribeBudgetActionHistoriesCommand,
  DescribeBudgetActionHistoriesCommandInput,
  DescribeBudgetActionHistoriesCommandOutput,
} from "../commands/DescribeBudgetActionHistoriesCommand";
import type { BudgetsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeBudgetActionHistories: (
  config: BudgetsPaginationConfiguration,
  input: DescribeBudgetActionHistoriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeBudgetActionHistoriesCommandOutput, NonNullable<DescribeBudgetActionHistoriesCommandOutput["ActionHistories"]>[number]> = createPaginator<
  BudgetsPaginationConfiguration,
  DescribeBudgetActionHistoriesCommandInput,
  DescribeBudgetActionHistoriesCommandOutput,
  NonNullable<DescribeBudgetActionHistoriesCommandOutput["ActionHistories"]>[number]
>(BudgetsClient, DescribeBudgetActionHistoriesCommand, "NextToken", "NextToken", "MaxResults", "ActionHistories");
