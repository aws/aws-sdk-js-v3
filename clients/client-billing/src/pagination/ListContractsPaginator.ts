// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingClient } from "../BillingClient";
import {
  ListContractsCommand,
  ListContractsCommandInput,
  ListContractsCommandOutput,
} from "../commands/ListContractsCommand";
import type { BillingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContracts: (
  config: BillingPaginationConfiguration,
  input: ListContractsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContractsCommandOutput, NonNullable<ListContractsCommandOutput["items"]>[number]> = createPaginator<
  BillingPaginationConfiguration,
  ListContractsCommandInput,
  ListContractsCommandOutput,
  NonNullable<ListContractsCommandOutput["items"]>[number]
>(BillingClient, ListContractsCommand, "nextToken", "nextToken", "maxResults", "items");
