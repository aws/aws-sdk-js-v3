// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountsForProvisionedPermissionSetCommand,
  ListAccountsForProvisionedPermissionSetCommandInput,
  ListAccountsForProvisionedPermissionSetCommandOutput,
} from "../commands/ListAccountsForProvisionedPermissionSetCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountsForProvisionedPermissionSet: (
  config: SSOAdminPaginationConfiguration,
  input: ListAccountsForProvisionedPermissionSetCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountsForProvisionedPermissionSetCommandOutput, NonNullable<ListAccountsForProvisionedPermissionSetCommandOutput["AccountIds"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListAccountsForProvisionedPermissionSetCommandInput,
  ListAccountsForProvisionedPermissionSetCommandOutput,
  NonNullable<ListAccountsForProvisionedPermissionSetCommandOutput["AccountIds"]>[number]
>(SSOAdminClient, ListAccountsForProvisionedPermissionSetCommand, "NextToken", "NextToken", "MaxResults", "AccountIds");
