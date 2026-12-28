// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworksCommand,
  ListNetworksCommandInput,
  ListNetworksCommandOutput,
} from "../commands/ListNetworksCommand";
import { WickrClient } from "../WickrClient";
import type { WickrPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworks: (
  config: WickrPaginationConfiguration,
  input: ListNetworksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworksCommandOutput, NonNullable<ListNetworksCommandOutput["networks"]>[number]> = createPaginator<
  WickrPaginationConfiguration,
  ListNetworksCommandInput,
  ListNetworksCommandOutput,
  NonNullable<ListNetworksCommandOutput["networks"]>[number]
>(WickrClient, ListNetworksCommand, "nextToken", "nextToken", "maxResults", "networks");
