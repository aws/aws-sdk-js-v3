// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BillingconductorClient } from "../BillingconductorClient";
import {
  ListAccountAssociationsCommand,
  ListAccountAssociationsCommandInput,
  ListAccountAssociationsCommandOutput,
} from "../commands/ListAccountAssociationsCommand";
import type { BillingconductorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountAssociations: (
  config: BillingconductorPaginationConfiguration,
  input: ListAccountAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountAssociationsCommandOutput, NonNullable<ListAccountAssociationsCommandOutput["LinkedAccounts"]>[number]> = createPaginator<
  BillingconductorPaginationConfiguration,
  ListAccountAssociationsCommandInput,
  ListAccountAssociationsCommandOutput,
  NonNullable<ListAccountAssociationsCommandOutput["LinkedAccounts"]>[number]
>(BillingconductorClient, ListAccountAssociationsCommand, "NextToken", "NextToken", "", "LinkedAccounts");
