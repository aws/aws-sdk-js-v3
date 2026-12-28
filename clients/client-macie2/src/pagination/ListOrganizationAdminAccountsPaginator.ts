// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOrganizationAdminAccountsCommand,
  ListOrganizationAdminAccountsCommandInput,
  ListOrganizationAdminAccountsCommandOutput,
} from "../commands/ListOrganizationAdminAccountsCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOrganizationAdminAccounts: (
  config: Macie2PaginationConfiguration,
  input: ListOrganizationAdminAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOrganizationAdminAccountsCommandOutput, NonNullable<ListOrganizationAdminAccountsCommandOutput["adminAccounts"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  ListOrganizationAdminAccountsCommandInput,
  ListOrganizationAdminAccountsCommandOutput,
  NonNullable<ListOrganizationAdminAccountsCommandOutput["adminAccounts"]>[number]
>(Macie2Client, ListOrganizationAdminAccountsCommand, "nextToken", "nextToken", "maxResults", "adminAccounts");
