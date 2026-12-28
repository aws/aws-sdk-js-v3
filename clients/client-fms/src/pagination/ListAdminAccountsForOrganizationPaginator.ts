// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAdminAccountsForOrganizationCommand,
  ListAdminAccountsForOrganizationCommandInput,
  ListAdminAccountsForOrganizationCommandOutput,
} from "../commands/ListAdminAccountsForOrganizationCommand";
import { FMSClient } from "../FMSClient";
import type { FMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAdminAccountsForOrganization: (
  config: FMSPaginationConfiguration,
  input: ListAdminAccountsForOrganizationCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAdminAccountsForOrganizationCommandOutput, NonNullable<ListAdminAccountsForOrganizationCommandOutput["AdminAccounts"]>[number]> = createPaginator<
  FMSPaginationConfiguration,
  ListAdminAccountsForOrganizationCommandInput,
  ListAdminAccountsForOrganizationCommandOutput,
  NonNullable<ListAdminAccountsForOrganizationCommandOutput["AdminAccounts"]>[number]
>(FMSClient, ListAdminAccountsForOrganizationCommand, "NextToken", "NextToken", "MaxResults", "AdminAccounts");
