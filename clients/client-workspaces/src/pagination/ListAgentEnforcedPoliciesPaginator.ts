// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListAgentEnforcedPoliciesCommandOutput> = createPaginator<
  WorkSpacesPaginationConfiguration,
  ListAgentEnforcedPoliciesCommandInput,
  ListAgentEnforcedPoliciesCommandOutput
>(WorkSpacesClient, ListAgentEnforcedPoliciesCommand, "NextToken", "NextToken", "MaxResults");
