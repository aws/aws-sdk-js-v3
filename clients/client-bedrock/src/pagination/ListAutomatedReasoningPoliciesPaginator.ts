// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListAutomatedReasoningPoliciesCommand,
  ListAutomatedReasoningPoliciesCommandInput,
  ListAutomatedReasoningPoliciesCommandOutput,
} from "../commands/ListAutomatedReasoningPoliciesCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutomatedReasoningPolicies: (
  config: BedrockPaginationConfiguration,
  input: ListAutomatedReasoningPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutomatedReasoningPoliciesCommandOutput, NonNullable<ListAutomatedReasoningPoliciesCommandOutput["automatedReasoningPolicySummaries"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListAutomatedReasoningPoliciesCommandInput,
  ListAutomatedReasoningPoliciesCommandOutput,
  NonNullable<ListAutomatedReasoningPoliciesCommandOutput["automatedReasoningPolicySummaries"]>[number]
>(BedrockClient, ListAutomatedReasoningPoliciesCommand, "nextToken", "nextToken", "maxResults", "automatedReasoningPolicySummaries");
