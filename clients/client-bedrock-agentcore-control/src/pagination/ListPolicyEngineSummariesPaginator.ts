// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListPolicyEngineSummariesCommand,
  ListPolicyEngineSummariesCommandInput,
  ListPolicyEngineSummariesCommandOutput,
} from "../commands/ListPolicyEngineSummariesCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicyEngineSummaries: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListPolicyEngineSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicyEngineSummariesCommandOutput, NonNullable<ListPolicyEngineSummariesCommandOutput["policyEngines"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListPolicyEngineSummariesCommandInput,
  ListPolicyEngineSummariesCommandOutput,
  NonNullable<ListPolicyEngineSummariesCommandOutput["policyEngines"]>[number]
>(BedrockAgentCoreControlClient, ListPolicyEngineSummariesCommand, "nextToken", "nextToken", "maxResults", "policyEngines");
