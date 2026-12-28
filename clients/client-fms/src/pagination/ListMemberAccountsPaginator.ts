// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMemberAccountsCommand,
  ListMemberAccountsCommandInput,
  ListMemberAccountsCommandOutput,
} from "../commands/ListMemberAccountsCommand";
import { FMSClient } from "../FMSClient";
import type { FMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMemberAccounts: (
  config: FMSPaginationConfiguration,
  input: ListMemberAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMemberAccountsCommandOutput, NonNullable<ListMemberAccountsCommandOutput["MemberAccounts"]>[number]> = createPaginator<
  FMSPaginationConfiguration,
  ListMemberAccountsCommandInput,
  ListMemberAccountsCommandOutput,
  NonNullable<ListMemberAccountsCommandOutput["MemberAccounts"]>[number]
>(FMSClient, ListMemberAccountsCommand, "NextToken", "NextToken", "MaxResults", "MemberAccounts");
