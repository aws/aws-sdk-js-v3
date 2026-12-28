// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContextStoresCommand,
  ListContextStoresCommandInput,
  ListContextStoresCommandOutput,
} from "../commands/ListContextStoresCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContextStores: (
  config: NetworkManagerPaginationConfiguration,
  input: ListContextStoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContextStoresCommandOutput, NonNullable<ListContextStoresCommandOutput["ContextStores"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListContextStoresCommandInput,
  ListContextStoresCommandOutput,
  NonNullable<ListContextStoresCommandOutput["ContextStores"]>[number]
>(NetworkManagerClient, ListContextStoresCommand, "NextToken", "NextToken", "MaxResults", "ContextStores");
