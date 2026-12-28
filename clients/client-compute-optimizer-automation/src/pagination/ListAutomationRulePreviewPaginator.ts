// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutomationRulePreviewCommand,
  ListAutomationRulePreviewCommandInput,
  ListAutomationRulePreviewCommandOutput,
} from "../commands/ListAutomationRulePreviewCommand";
import { ComputeOptimizerAutomationClient } from "../ComputeOptimizerAutomationClient";
import type { ComputeOptimizerAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutomationRulePreview: (
  config: ComputeOptimizerAutomationPaginationConfiguration,
  input: ListAutomationRulePreviewCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutomationRulePreviewCommandOutput, NonNullable<ListAutomationRulePreviewCommandOutput["previewResults"]>[number]> = createPaginator<
  ComputeOptimizerAutomationPaginationConfiguration,
  ListAutomationRulePreviewCommandInput,
  ListAutomationRulePreviewCommandOutput,
  NonNullable<ListAutomationRulePreviewCommandOutput["previewResults"]>[number]
>(ComputeOptimizerAutomationClient, ListAutomationRulePreviewCommand, "nextToken", "nextToken", "maxResults", "previewResults");
