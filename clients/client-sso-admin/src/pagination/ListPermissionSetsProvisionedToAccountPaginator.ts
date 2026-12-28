// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPermissionSetsProvisionedToAccountCommand,
  ListPermissionSetsProvisionedToAccountCommandInput,
  ListPermissionSetsProvisionedToAccountCommandOutput,
} from "../commands/ListPermissionSetsProvisionedToAccountCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPermissionSetsProvisionedToAccount: (
  config: SSOAdminPaginationConfiguration,
  input: ListPermissionSetsProvisionedToAccountCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPermissionSetsProvisionedToAccountCommandOutput, NonNullable<ListPermissionSetsProvisionedToAccountCommandOutput["PermissionSets"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListPermissionSetsProvisionedToAccountCommandInput,
  ListPermissionSetsProvisionedToAccountCommandOutput,
  NonNullable<ListPermissionSetsProvisionedToAccountCommandOutput["PermissionSets"]>[number]
>(SSOAdminClient, ListPermissionSetsProvisionedToAccountCommand, "NextToken", "NextToken", "MaxResults", "PermissionSets");
