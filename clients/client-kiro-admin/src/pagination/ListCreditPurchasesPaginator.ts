// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCreditPurchasesCommand,
  ListCreditPurchasesCommandInput,
  ListCreditPurchasesCommandOutput,
} from "../commands/ListCreditPurchasesCommand";
import { KiroAdminClient } from "../KiroAdminClient";
import type { KiroAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCreditPurchases: (
  config: KiroAdminPaginationConfiguration,
  input: ListCreditPurchasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCreditPurchasesCommandOutput, NonNullable<ListCreditPurchasesCommandOutput["creditPurchases"]>[number]> = createPaginator<
  KiroAdminPaginationConfiguration,
  ListCreditPurchasesCommandInput,
  ListCreditPurchasesCommandOutput,
  NonNullable<ListCreditPurchasesCommandOutput["creditPurchases"]>[number]
>(KiroAdminClient, ListCreditPurchasesCommand, "nextToken", "nextToken", "maxResults", "creditPurchases");
