// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPermissionSetsCommand,
  ListPermissionSetsCommandInput,
  ListPermissionSetsCommandOutput,
} from "../commands/ListPermissionSetsCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPermissionSets: (
  config: SSOAdminPaginationConfiguration,
  input: ListPermissionSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPermissionSetsCommandOutput, NonNullable<ListPermissionSetsCommandOutput["PermissionSets"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListPermissionSetsCommandInput,
  ListPermissionSetsCommandOutput,
  NonNullable<ListPermissionSetsCommandOutput["PermissionSets"]>[number]
>(SSOAdminClient, ListPermissionSetsCommand, "NextToken", "NextToken", "MaxResults", "PermissionSets");
