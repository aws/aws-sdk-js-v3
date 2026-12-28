// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListRolesCommand, ListRolesCommandInput, ListRolesCommandOutput } from "../commands/ListRolesCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRoles: (
  config: IAMPaginationConfiguration,
  input: ListRolesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRolesCommandOutput, NonNullable<ListRolesCommandOutput["Roles"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListRolesCommandInput,
  ListRolesCommandOutput,
  NonNullable<ListRolesCommandOutput["Roles"]>[number]
>(IAMClient, ListRolesCommand, "Marker", "Marker", "MaxItems", "Roles");
