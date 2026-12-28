// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListPolicyGenerationsCommand,
  ListPolicyGenerationsCommandInput,
  ListPolicyGenerationsCommandOutput,
} from "../commands/ListPolicyGenerationsCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicyGenerations: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListPolicyGenerationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicyGenerationsCommandOutput, NonNullable<ListPolicyGenerationsCommandOutput["policyGenerations"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListPolicyGenerationsCommandInput,
  ListPolicyGenerationsCommandOutput,
  NonNullable<ListPolicyGenerationsCommandOutput["policyGenerations"]>[number]
>(BedrockAgentCoreControlClient, ListPolicyGenerationsCommand, "nextToken", "nextToken", "maxResults", "policyGenerations");
