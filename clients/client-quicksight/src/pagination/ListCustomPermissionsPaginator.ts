// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomPermissionsCommand,
  ListCustomPermissionsCommandInput,
  ListCustomPermissionsCommandOutput,
} from "../commands/ListCustomPermissionsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomPermissions: (
  config: QuickSightPaginationConfiguration,
  input: ListCustomPermissionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomPermissionsCommandOutput, NonNullable<ListCustomPermissionsCommandOutput["CustomPermissionsList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListCustomPermissionsCommandInput,
  ListCustomPermissionsCommandOutput,
  NonNullable<ListCustomPermissionsCommandOutput["CustomPermissionsList"]>[number]
>(QuickSightClient, ListCustomPermissionsCommand, "NextToken", "NextToken", "MaxResults", "CustomPermissionsList");
