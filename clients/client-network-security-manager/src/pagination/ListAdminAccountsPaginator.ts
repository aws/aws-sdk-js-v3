// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAdminAccountsCommand,
  ListAdminAccountsCommandInput,
  ListAdminAccountsCommandOutput,
} from "../commands/ListAdminAccountsCommand";
import { NetworkSecurityManagerClient } from "../NetworkSecurityManagerClient";
import type { NetworkSecurityManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAdminAccounts: (
  config: NetworkSecurityManagerPaginationConfiguration,
  input: ListAdminAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAdminAccountsCommandOutput, NonNullable<ListAdminAccountsCommandOutput["adminAccounts"]>[number]> = createPaginator<
  NetworkSecurityManagerPaginationConfiguration,
  ListAdminAccountsCommandInput,
  ListAdminAccountsCommandOutput,
  NonNullable<ListAdminAccountsCommandOutput["adminAccounts"]>[number]
>(NetworkSecurityManagerClient, ListAdminAccountsCommand, "nextToken", "nextToken", "maxResults", "adminAccounts");
