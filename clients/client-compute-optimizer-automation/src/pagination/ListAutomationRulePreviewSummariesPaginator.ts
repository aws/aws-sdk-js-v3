// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutomationRulePreviewSummariesCommand,
  ListAutomationRulePreviewSummariesCommandInput,
  ListAutomationRulePreviewSummariesCommandOutput,
} from "../commands/ListAutomationRulePreviewSummariesCommand";
import { ComputeOptimizerAutomationClient } from "../ComputeOptimizerAutomationClient";
import type { ComputeOptimizerAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutomationRulePreviewSummaries: (
  config: ComputeOptimizerAutomationPaginationConfiguration,
  input: ListAutomationRulePreviewSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutomationRulePreviewSummariesCommandOutput, NonNullable<ListAutomationRulePreviewSummariesCommandOutput["previewResultSummaries"]>[number]> = createPaginator<
  ComputeOptimizerAutomationPaginationConfiguration,
  ListAutomationRulePreviewSummariesCommandInput,
  ListAutomationRulePreviewSummariesCommandOutput,
  NonNullable<ListAutomationRulePreviewSummariesCommandOutput["previewResultSummaries"]>[number]
>(ComputeOptimizerAutomationClient, ListAutomationRulePreviewSummariesCommand, "nextToken", "nextToken", "maxResults", "previewResultSummaries");
