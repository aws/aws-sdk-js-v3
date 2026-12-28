// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListVmEntitlementsCommand,
  ListVmEntitlementsCommandInput,
  ListVmEntitlementsCommandOutput,
} from "../commands/ListVmEntitlementsCommand";
import { EvsClient } from "../EvsClient";
import type { EvsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVmEntitlements: (
  config: EvsPaginationConfiguration,
  input: ListVmEntitlementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVmEntitlementsCommandOutput, NonNullable<ListVmEntitlementsCommandOutput["entitlements"]>[number]> = createPaginator<
  EvsPaginationConfiguration,
  ListVmEntitlementsCommandInput,
  ListVmEntitlementsCommandOutput,
  NonNullable<ListVmEntitlementsCommandOutput["entitlements"]>[number]
>(EvsClient, ListVmEntitlementsCommand, "nextToken", "nextToken", "maxResults", "entitlements");
