// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgentEnforcedPoliciesCommand,
  ListAgentEnforcedPoliciesCommandInput,
  ListAgentEnforcedPoliciesCommandOutput,
} from "../commands/ListAgentEnforcedPoliciesCommand";
import { WorkSpacesClient } from "../WorkSpacesClient";
import type { WorkSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgentEnforcedPolicies: (
  config: WorkSpacesPaginationConfiguration,
  input: ListAgentEnforcedPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentEnforcedPoliciesCommandOutput, NonNullable<ListAgentEnforcedPoliciesCommandOutput["PolicySummaries"]>[number]> = createPaginator<
  WorkSpacesPaginationConfiguration,
  ListAgentEnforcedPoliciesCommandInput,
  ListAgentEnforcedPoliciesCommandOutput,
  NonNullable<ListAgentEnforcedPoliciesCommandOutput["PolicySummaries"]>[number]
>(WorkSpacesClient, ListAgentEnforcedPoliciesCommand, "NextToken", "NextToken", "MaxResults", "PolicySummaries");
