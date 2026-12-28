// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutomationRulesCommand,
  ListAutomationRulesCommandInput,
  ListAutomationRulesCommandOutput,
} from "../commands/ListAutomationRulesCommand";
import { ComputeOptimizerAutomationClient } from "../ComputeOptimizerAutomationClient";
import type { ComputeOptimizerAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutomationRules: (
  config: ComputeOptimizerAutomationPaginationConfiguration,
  input: ListAutomationRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutomationRulesCommandOutput, NonNullable<ListAutomationRulesCommandOutput["automationRules"]>[number]> = createPaginator<
  ComputeOptimizerAutomationPaginationConfiguration,
  ListAutomationRulesCommandInput,
  ListAutomationRulesCommandOutput,
  NonNullable<ListAutomationRulesCommandOutput["automationRules"]>[number]
>(ComputeOptimizerAutomationClient, ListAutomationRulesCommand, "nextToken", "nextToken", "maxResults", "automationRules");
