// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedPoliciesInPermissionSetCommand,
  ListManagedPoliciesInPermissionSetCommandInput,
  ListManagedPoliciesInPermissionSetCommandOutput,
} from "../commands/ListManagedPoliciesInPermissionSetCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedPoliciesInPermissionSet: (
  config: SSOAdminPaginationConfiguration,
  input: ListManagedPoliciesInPermissionSetCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedPoliciesInPermissionSetCommandOutput, NonNullable<ListManagedPoliciesInPermissionSetCommandOutput["AttachedManagedPolicies"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListManagedPoliciesInPermissionSetCommandInput,
  ListManagedPoliciesInPermissionSetCommandOutput,
  NonNullable<ListManagedPoliciesInPermissionSetCommandOutput["AttachedManagedPolicies"]>[number]
>(SSOAdminClient, ListManagedPoliciesInPermissionSetCommand, "NextToken", "NextToken", "MaxResults", "AttachedManagedPolicies");
