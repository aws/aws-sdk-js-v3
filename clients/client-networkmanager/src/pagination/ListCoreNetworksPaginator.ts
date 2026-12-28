// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCoreNetworksCommand,
  ListCoreNetworksCommandInput,
  ListCoreNetworksCommandOutput,
} from "../commands/ListCoreNetworksCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCoreNetworks: (
  config: NetworkManagerPaginationConfiguration,
  input: ListCoreNetworksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCoreNetworksCommandOutput, NonNullable<ListCoreNetworksCommandOutput["CoreNetworks"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListCoreNetworksCommandInput,
  ListCoreNetworksCommandOutput,
  NonNullable<ListCoreNetworksCommandOutput["CoreNetworks"]>[number]
>(NetworkManagerClient, ListCoreNetworksCommand, "NextToken", "NextToken", "MaxResults", "CoreNetworks");
