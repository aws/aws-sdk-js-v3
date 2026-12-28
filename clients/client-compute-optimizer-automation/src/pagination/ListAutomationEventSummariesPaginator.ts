// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutomationEventSummariesCommand,
  ListAutomationEventSummariesCommandInput,
  ListAutomationEventSummariesCommandOutput,
} from "../commands/ListAutomationEventSummariesCommand";
import { ComputeOptimizerAutomationClient } from "../ComputeOptimizerAutomationClient";
import type { ComputeOptimizerAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutomationEventSummaries: (
  config: ComputeOptimizerAutomationPaginationConfiguration,
  input: ListAutomationEventSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutomationEventSummariesCommandOutput, NonNullable<ListAutomationEventSummariesCommandOutput["automationEventSummaries"]>[number]> = createPaginator<
  ComputeOptimizerAutomationPaginationConfiguration,
  ListAutomationEventSummariesCommandInput,
  ListAutomationEventSummariesCommandOutput,
  NonNullable<ListAutomationEventSummariesCommandOutput["automationEventSummaries"]>[number]
>(ComputeOptimizerAutomationClient, ListAutomationEventSummariesCommand, "nextToken", "nextToken", "maxResults", "automationEventSummaries");
