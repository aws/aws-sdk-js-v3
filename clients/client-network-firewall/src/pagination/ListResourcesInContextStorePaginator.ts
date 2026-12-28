// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourcesInContextStoreCommand,
  ListResourcesInContextStoreCommandInput,
  ListResourcesInContextStoreCommandOutput,
} from "../commands/ListResourcesInContextStoreCommand";
import { NetworkFirewallClient } from "../NetworkFirewallClient";
import type { NetworkFirewallPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourcesInContextStore: (
  config: NetworkFirewallPaginationConfiguration,
  input: ListResourcesInContextStoreCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourcesInContextStoreCommandOutput, NonNullable<ListResourcesInContextStoreCommandOutput["ResourceContexts"]>[number]> = createPaginator<
  NetworkFirewallPaginationConfiguration,
  ListResourcesInContextStoreCommandInput,
  ListResourcesInContextStoreCommandOutput,
  NonNullable<ListResourcesInContextStoreCommandOutput["ResourceContexts"]>[number]
>(NetworkFirewallClient, ListResourcesInContextStoreCommand, "NextToken", "NextToken", "MaxResults", "ResourceContexts");
