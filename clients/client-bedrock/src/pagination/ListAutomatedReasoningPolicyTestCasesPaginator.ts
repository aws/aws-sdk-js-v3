// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListAutomatedReasoningPolicyTestCasesCommand,
  ListAutomatedReasoningPolicyTestCasesCommandInput,
  ListAutomatedReasoningPolicyTestCasesCommandOutput,
} from "../commands/ListAutomatedReasoningPolicyTestCasesCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutomatedReasoningPolicyTestCases: (
  config: BedrockPaginationConfiguration,
  input: ListAutomatedReasoningPolicyTestCasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutomatedReasoningPolicyTestCasesCommandOutput, NonNullable<ListAutomatedReasoningPolicyTestCasesCommandOutput["testCases"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListAutomatedReasoningPolicyTestCasesCommandInput,
  ListAutomatedReasoningPolicyTestCasesCommandOutput,
  NonNullable<ListAutomatedReasoningPolicyTestCasesCommandOutput["testCases"]>[number]
>(BedrockClient, ListAutomatedReasoningPolicyTestCasesCommand, "nextToken", "nextToken", "maxResults", "testCases");
