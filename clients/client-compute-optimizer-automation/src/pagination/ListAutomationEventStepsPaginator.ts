// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutomationEventStepsCommand,
  ListAutomationEventStepsCommandInput,
  ListAutomationEventStepsCommandOutput,
} from "../commands/ListAutomationEventStepsCommand";
import { ComputeOptimizerAutomationClient } from "../ComputeOptimizerAutomationClient";
import type { ComputeOptimizerAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutomationEventSteps: (
  config: ComputeOptimizerAutomationPaginationConfiguration,
  input: ListAutomationEventStepsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutomationEventStepsCommandOutput, NonNullable<ListAutomationEventStepsCommandOutput["automationEventSteps"]>[number]> = createPaginator<
  ComputeOptimizerAutomationPaginationConfiguration,
  ListAutomationEventStepsCommandInput,
  ListAutomationEventStepsCommandOutput,
  NonNullable<ListAutomationEventStepsCommandOutput["automationEventSteps"]>[number]
>(ComputeOptimizerAutomationClient, ListAutomationEventStepsCommand, "nextToken", "nextToken", "maxResults", "automationEventSteps");
