// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOrganizationAdminAccountsCommand,
  ListOrganizationAdminAccountsCommandInput,
  ListOrganizationAdminAccountsCommandOutput,
} from "../commands/ListOrganizationAdminAccountsCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOrganizationAdminAccounts: (
  config: GuardDutyPaginationConfiguration,
  input: ListOrganizationAdminAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOrganizationAdminAccountsCommandOutput, NonNullable<ListOrganizationAdminAccountsCommandOutput["AdminAccounts"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListOrganizationAdminAccountsCommandInput,
  ListOrganizationAdminAccountsCommandOutput,
  NonNullable<ListOrganizationAdminAccountsCommandOutput["AdminAccounts"]>[number]
>(GuardDutyClient, ListOrganizationAdminAccountsCommand, "NextToken", "NextToken", "MaxResults", "AdminAccounts");
