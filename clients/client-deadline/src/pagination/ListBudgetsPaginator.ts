// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListBudgetsCommand, ListBudgetsCommandInput, ListBudgetsCommandOutput } from "../commands/ListBudgetsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBudgets: (
  config: DeadlinePaginationConfiguration,
  input: ListBudgetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBudgetsCommandOutput, NonNullable<ListBudgetsCommandOutput["budgets"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListBudgetsCommandInput,
  ListBudgetsCommandOutput,
  NonNullable<ListBudgetsCommandOutput["budgets"]>[number]
>(DeadlineClient, ListBudgetsCommand, "nextToken", "nextToken", "maxResults", "budgets");
