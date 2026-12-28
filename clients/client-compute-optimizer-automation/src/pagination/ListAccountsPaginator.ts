// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountsCommand,
  ListAccountsCommandInput,
  ListAccountsCommandOutput,
} from "../commands/ListAccountsCommand";
import { ComputeOptimizerAutomationClient } from "../ComputeOptimizerAutomationClient";
import type { ComputeOptimizerAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccounts: (
  config: ComputeOptimizerAutomationPaginationConfiguration,
  input: ListAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountsCommandOutput, NonNullable<ListAccountsCommandOutput["accounts"]>[number]> = createPaginator<
  ComputeOptimizerAutomationPaginationConfiguration,
  ListAccountsCommandInput,
  ListAccountsCommandOutput,
  NonNullable<ListAccountsCommandOutput["accounts"]>[number]
>(ComputeOptimizerAutomationClient, ListAccountsCommand, "nextToken", "nextToken", "maxResults", "accounts");
