// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutomationEventsCommand,
  ListAutomationEventsCommandInput,
  ListAutomationEventsCommandOutput,
} from "../commands/ListAutomationEventsCommand";
import { ComputeOptimizerAutomationClient } from "../ComputeOptimizerAutomationClient";
import type { ComputeOptimizerAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutomationEvents: (
  config: ComputeOptimizerAutomationPaginationConfiguration,
  input: ListAutomationEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutomationEventsCommandOutput, NonNullable<ListAutomationEventsCommandOutput["automationEvents"]>[number]> = createPaginator<
  ComputeOptimizerAutomationPaginationConfiguration,
  ListAutomationEventsCommandInput,
  ListAutomationEventsCommandOutput,
  NonNullable<ListAutomationEventsCommandOutput["automationEvents"]>[number]
>(ComputeOptimizerAutomationClient, ListAutomationEventsCommand, "nextToken", "nextToken", "maxResults", "automationEvents");
