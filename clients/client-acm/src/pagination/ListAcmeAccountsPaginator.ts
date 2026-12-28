// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ACMClient } from "../ACMClient";
import {
  ListAcmeAccountsCommand,
  ListAcmeAccountsCommandInput,
  ListAcmeAccountsCommandOutput,
} from "../commands/ListAcmeAccountsCommand";
import type { ACMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAcmeAccounts: (
  config: ACMPaginationConfiguration,
  input: ListAcmeAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAcmeAccountsCommandOutput, NonNullable<ListAcmeAccountsCommandOutput["AcmeAccounts"]>[number]> = createPaginator<
  ACMPaginationConfiguration,
  ListAcmeAccountsCommandInput,
  ListAcmeAccountsCommandOutput,
  NonNullable<ListAcmeAccountsCommandOutput["AcmeAccounts"]>[number]
>(ACMClient, ListAcmeAccountsCommand, "NextToken", "NextToken", "MaxResults", "AcmeAccounts");
