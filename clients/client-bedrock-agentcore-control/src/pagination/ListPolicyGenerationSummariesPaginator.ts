// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListPolicyGenerationSummariesCommand,
  ListPolicyGenerationSummariesCommandInput,
  ListPolicyGenerationSummariesCommandOutput,
} from "../commands/ListPolicyGenerationSummariesCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicyGenerationSummaries: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListPolicyGenerationSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicyGenerationSummariesCommandOutput, NonNullable<ListPolicyGenerationSummariesCommandOutput["policyGenerations"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListPolicyGenerationSummariesCommandInput,
  ListPolicyGenerationSummariesCommandOutput,
  NonNullable<ListPolicyGenerationSummariesCommandOutput["policyGenerations"]>[number]
>(BedrockAgentCoreControlClient, ListPolicyGenerationSummariesCommand, "nextToken", "nextToken", "maxResults", "policyGenerations");
