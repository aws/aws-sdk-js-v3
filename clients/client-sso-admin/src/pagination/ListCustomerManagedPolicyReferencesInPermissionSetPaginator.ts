// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomerManagedPolicyReferencesInPermissionSetCommand,
  ListCustomerManagedPolicyReferencesInPermissionSetCommandInput,
  ListCustomerManagedPolicyReferencesInPermissionSetCommandOutput,
} from "../commands/ListCustomerManagedPolicyReferencesInPermissionSetCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomerManagedPolicyReferencesInPermissionSet: (
  config: SSOAdminPaginationConfiguration,
  input: ListCustomerManagedPolicyReferencesInPermissionSetCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomerManagedPolicyReferencesInPermissionSetCommandOutput, NonNullable<ListCustomerManagedPolicyReferencesInPermissionSetCommandOutput["CustomerManagedPolicyReferences"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListCustomerManagedPolicyReferencesInPermissionSetCommandInput,
  ListCustomerManagedPolicyReferencesInPermissionSetCommandOutput,
  NonNullable<ListCustomerManagedPolicyReferencesInPermissionSetCommandOutput["CustomerManagedPolicyReferences"]>[number]
>(SSOAdminClient, ListCustomerManagedPolicyReferencesInPermissionSetCommand, "NextToken", "NextToken", "MaxResults", "CustomerManagedPolicyReferences");
