// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AccountAccessRuntimeClient } from "../AccountAccessRuntimeClient";
import { ListRolesCommand, ListRolesCommandInput, ListRolesCommandOutput } from "../commands/ListRolesCommand";
import type { AccountAccessRuntimePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRoles: (
  config: AccountAccessRuntimePaginationConfiguration,
  input: ListRolesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRolesCommandOutput, NonNullable<ListRolesCommandOutput["roles"]>[number]> = createPaginator<
  AccountAccessRuntimePaginationConfiguration,
  ListRolesCommandInput,
  ListRolesCommandOutput,
  NonNullable<ListRolesCommandOutput["roles"]>[number]
>(AccountAccessRuntimeClient, ListRolesCommand, "nextToken", "nextToken", "maxResults", "roles");
