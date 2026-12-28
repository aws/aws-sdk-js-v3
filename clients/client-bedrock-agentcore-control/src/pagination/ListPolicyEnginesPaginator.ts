// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListPolicyEnginesCommand,
  ListPolicyEnginesCommandInput,
  ListPolicyEnginesCommandOutput,
} from "../commands/ListPolicyEnginesCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicyEngines: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListPolicyEnginesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicyEnginesCommandOutput, NonNullable<ListPolicyEnginesCommandOutput["policyEngines"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListPolicyEnginesCommandInput,
  ListPolicyEnginesCommandOutput,
  NonNullable<ListPolicyEnginesCommandOutput["policyEngines"]>[number]
>(BedrockAgentCoreControlClient, ListPolicyEnginesCommand, "nextToken", "nextToken", "maxResults", "policyEngines");
