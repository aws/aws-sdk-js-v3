// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListAutomatedReasoningPolicyTestResultsCommand,
  ListAutomatedReasoningPolicyTestResultsCommandInput,
  ListAutomatedReasoningPolicyTestResultsCommandOutput,
} from "../commands/ListAutomatedReasoningPolicyTestResultsCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutomatedReasoningPolicyTestResults: (
  config: BedrockPaginationConfiguration,
  input: ListAutomatedReasoningPolicyTestResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutomatedReasoningPolicyTestResultsCommandOutput, NonNullable<ListAutomatedReasoningPolicyTestResultsCommandOutput["testResults"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListAutomatedReasoningPolicyTestResultsCommandInput,
  ListAutomatedReasoningPolicyTestResultsCommandOutput,
  NonNullable<ListAutomatedReasoningPolicyTestResultsCommandOutput["testResults"]>[number]
>(BedrockClient, ListAutomatedReasoningPolicyTestResultsCommand, "nextToken", "nextToken", "maxResults", "testResults");
