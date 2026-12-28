// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourcePermissionStatementsCommand,
  ListResourcePermissionStatementsCommandInput,
  ListResourcePermissionStatementsCommandOutput,
} from "../commands/ListResourcePermissionStatementsCommand";
import { SigninClient } from "../SigninClient";
import type { SigninPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourcePermissionStatements: (
  config: SigninPaginationConfiguration,
  input: ListResourcePermissionStatementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourcePermissionStatementsCommandOutput, NonNullable<ListResourcePermissionStatementsCommandOutput["permissionStatements"]>[number]> = createPaginator<
  SigninPaginationConfiguration,
  ListResourcePermissionStatementsCommandInput,
  ListResourcePermissionStatementsCommandOutput,
  NonNullable<ListResourcePermissionStatementsCommandOutput["permissionStatements"]>[number]
>(SigninClient, ListResourcePermissionStatementsCommand, "nextToken", "nextToken", "maxResults", "permissionStatements");
