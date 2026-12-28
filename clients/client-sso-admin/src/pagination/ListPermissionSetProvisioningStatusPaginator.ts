// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPermissionSetProvisioningStatusCommand,
  ListPermissionSetProvisioningStatusCommandInput,
  ListPermissionSetProvisioningStatusCommandOutput,
} from "../commands/ListPermissionSetProvisioningStatusCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPermissionSetProvisioningStatus: (
  config: SSOAdminPaginationConfiguration,
  input: ListPermissionSetProvisioningStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPermissionSetProvisioningStatusCommandOutput, NonNullable<ListPermissionSetProvisioningStatusCommandOutput["PermissionSetsProvisioningStatus"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListPermissionSetProvisioningStatusCommandInput,
  ListPermissionSetProvisioningStatusCommandOutput,
  NonNullable<ListPermissionSetProvisioningStatusCommandOutput["PermissionSetsProvisioningStatus"]>[number]
>(SSOAdminClient, ListPermissionSetProvisioningStatusCommand, "NextToken", "NextToken", "MaxResults", "PermissionSetsProvisioningStatus");
