// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AccountAccessClient } from "../AccountAccessClient";
import {
  ListEntitlementsCommand,
  ListEntitlementsCommandInput,
  ListEntitlementsCommandOutput,
} from "../commands/ListEntitlementsCommand";
import type { AccountAccessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEntitlements: (
  config: AccountAccessPaginationConfiguration,
  input: ListEntitlementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEntitlementsCommandOutput, NonNullable<ListEntitlementsCommandOutput["entitlements"]>[number]> = createPaginator<
  AccountAccessPaginationConfiguration,
  ListEntitlementsCommandInput,
  ListEntitlementsCommandOutput,
  NonNullable<ListEntitlementsCommandOutput["entitlements"]>[number]
>(AccountAccessClient, ListEntitlementsCommand, "nextToken", "nextToken", "", "entitlements");
