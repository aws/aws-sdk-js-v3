// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountRolesCommand,
  ListAccountRolesCommandInput,
  ListAccountRolesCommandOutput,
} from "../commands/ListAccountRolesCommand";
import { SSOClient } from "../SSOClient";
import type { SSOPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountRoles: (
  config: SSOPaginationConfiguration,
  input: ListAccountRolesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountRolesCommandOutput, NonNullable<ListAccountRolesCommandOutput["roleList"]>[number]> = createPaginator<
  SSOPaginationConfiguration,
  ListAccountRolesCommandInput,
  ListAccountRolesCommandOutput,
  NonNullable<ListAccountRolesCommandOutput["roleList"]>[number]
>(SSOClient, ListAccountRolesCommand, "nextToken", "nextToken", "maxResults", "roleList");
