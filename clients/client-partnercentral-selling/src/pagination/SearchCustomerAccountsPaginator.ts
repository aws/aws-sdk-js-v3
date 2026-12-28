// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchCustomerAccountsCommand,
  SearchCustomerAccountsCommandInput,
  SearchCustomerAccountsCommandOutput,
} from "../commands/SearchCustomerAccountsCommand";
import { PartnerCentralSellingClient } from "../PartnerCentralSellingClient";
import type { PartnerCentralSellingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchCustomerAccounts: (
  config: PartnerCentralSellingPaginationConfiguration,
  input: SearchCustomerAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchCustomerAccountsCommandOutput, NonNullable<SearchCustomerAccountsCommandOutput["CustomerAccountSummaries"]>[number]> = createPaginator<
  PartnerCentralSellingPaginationConfiguration,
  SearchCustomerAccountsCommandInput,
  SearchCustomerAccountsCommandOutput,
  NonNullable<SearchCustomerAccountsCommandOutput["CustomerAccountSummaries"]>[number]
>(PartnerCentralSellingClient, SearchCustomerAccountsCommand, "NextToken", "NextToken", "MaxResults", "CustomerAccountSummaries");
