// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAdminsManagingAccountCommand,
  ListAdminsManagingAccountCommandInput,
  ListAdminsManagingAccountCommandOutput,
} from "../commands/ListAdminsManagingAccountCommand";
import { FMSClient } from "../FMSClient";
import type { FMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAdminsManagingAccount: (
  config: FMSPaginationConfiguration,
  input: ListAdminsManagingAccountCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAdminsManagingAccountCommandOutput, NonNullable<ListAdminsManagingAccountCommandOutput["AdminAccounts"]>[number]> = createPaginator<
  FMSPaginationConfiguration,
  ListAdminsManagingAccountCommandInput,
  ListAdminsManagingAccountCommandOutput,
  NonNullable<ListAdminsManagingAccountCommandOutput["AdminAccounts"]>[number]
>(FMSClient, ListAdminsManagingAccountCommand, "NextToken", "NextToken", "MaxResults", "AdminAccounts");
