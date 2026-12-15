// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListWorkspaceEnforcedPoliciesCommandOutput> = createPaginator<
  WorkSpacesPaginationConfiguration,
  ListWorkspaceEnforcedPoliciesCommandInput,
  ListWorkspaceEnforcedPoliciesCommandOutput
>(WorkSpacesClient, ListWorkspaceEnforcedPoliciesCommand, "NextToken", "NextToken", "MaxResults");
