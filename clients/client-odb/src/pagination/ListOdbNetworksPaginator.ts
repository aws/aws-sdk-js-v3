// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOdbNetworksCommand,
  ListOdbNetworksCommandInput,
  ListOdbNetworksCommandOutput,
} from "../commands/ListOdbNetworksCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOdbNetworks: (
  config: OdbPaginationConfiguration,
  input: ListOdbNetworksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOdbNetworksCommandOutput, NonNullable<ListOdbNetworksCommandOutput["odbNetworks"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListOdbNetworksCommandInput,
  ListOdbNetworksCommandOutput,
  NonNullable<ListOdbNetworksCommandOutput["odbNetworks"]>[number]
>(OdbClient, ListOdbNetworksCommand, "nextToken", "nextToken", "maxResults", "odbNetworks");
