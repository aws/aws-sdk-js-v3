// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListPoliciesCommand,
  ListPoliciesCommandInput,
  ListPoliciesCommandOutput,
} from "../commands/ListPoliciesCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicies: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPoliciesCommandOutput, NonNullable<ListPoliciesCommandOutput["policies"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListPoliciesCommandInput,
  ListPoliciesCommandOutput,
  NonNullable<ListPoliciesCommandOutput["policies"]>[number]
>(BedrockAgentCoreControlClient, ListPoliciesCommand, "nextToken", "nextToken", "maxResults", "policies");
