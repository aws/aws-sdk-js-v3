// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityProfilePermissionsCommand,
  ListSecurityProfilePermissionsCommandInput,
  ListSecurityProfilePermissionsCommandOutput,
} from "../commands/ListSecurityProfilePermissionsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityProfilePermissions: (
  config: ConnectPaginationConfiguration,
  input: ListSecurityProfilePermissionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityProfilePermissionsCommandOutput, NonNullable<ListSecurityProfilePermissionsCommandOutput["Permissions"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListSecurityProfilePermissionsCommandInput,
  ListSecurityProfilePermissionsCommandOutput,
  NonNullable<ListSecurityProfilePermissionsCommandOutput["Permissions"]>[number]
>(ConnectClient, ListSecurityProfilePermissionsCommand, "NextToken", "NextToken", "MaxResults", "Permissions");
