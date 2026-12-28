// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListPolicySummariesCommand,
  ListPolicySummariesCommandInput,
  ListPolicySummariesCommandOutput,
} from "../commands/ListPolicySummariesCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicySummaries: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListPolicySummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicySummariesCommandOutput, NonNullable<ListPolicySummariesCommandOutput["policies"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListPolicySummariesCommandInput,
  ListPolicySummariesCommandOutput,
  NonNullable<ListPolicySummariesCommandOutput["policies"]>[number]
>(BedrockAgentCoreControlClient, ListPolicySummariesCommand, "nextToken", "nextToken", "maxResults", "policies");
