// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkspaceEnforcedPoliciesCommand,
  ListWorkspaceEnforcedPoliciesCommandInput,
  ListWorkspaceEnforcedPoliciesCommandOutput,
} from "../commands/ListWorkspaceEnforcedPoliciesCommand";
import { WorkSpacesClient } from "../WorkSpacesClient";
import type { WorkSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkspaceEnforcedPolicies: (
  config: WorkSpacesPaginationConfiguration,
  input: ListWorkspaceEnforcedPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkspaceEnforcedPoliciesCommandOutput, NonNullable<ListWorkspaceEnforcedPoliciesCommandOutput["PolicySummaries"]>[number]> = createPaginator<
  WorkSpacesPaginationConfiguration,
  ListWorkspaceEnforcedPoliciesCommandInput,
  ListWorkspaceEnforcedPoliciesCommandOutput,
  NonNullable<ListWorkspaceEnforcedPoliciesCommandOutput["PolicySummaries"]>[number]
>(WorkSpacesClient, ListWorkspaceEnforcedPoliciesCommand, "NextToken", "NextToken", "MaxResults", "PolicySummaries");
