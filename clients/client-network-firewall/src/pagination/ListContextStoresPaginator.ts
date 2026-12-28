// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContextStoresCommand,
  ListContextStoresCommandInput,
  ListContextStoresCommandOutput,
} from "../commands/ListContextStoresCommand";
import { NetworkFirewallClient } from "../NetworkFirewallClient";
import type { NetworkFirewallPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContextStores: (
  config: NetworkFirewallPaginationConfiguration,
  input: ListContextStoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContextStoresCommandOutput, NonNullable<ListContextStoresCommandOutput["ContextStores"]>[number]> = createPaginator<
  NetworkFirewallPaginationConfiguration,
  ListContextStoresCommandInput,
  ListContextStoresCommandOutput,
  NonNullable<ListContextStoresCommandOutput["ContextStores"]>[number]
>(NetworkFirewallClient, ListContextStoresCommand, "NextToken", "NextToken", "MaxResults", "ContextStores");
