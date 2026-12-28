// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServiceNetworksCommand,
  ListServiceNetworksCommandInput,
  ListServiceNetworksCommandOutput,
} from "../commands/ListServiceNetworksCommand";
import { VPCLatticeClient } from "../VPCLatticeClient";
import type { VPCLatticePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceNetworks: (
  config: VPCLatticePaginationConfiguration,
  input: ListServiceNetworksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceNetworksCommandOutput, NonNullable<ListServiceNetworksCommandOutput["items"]>[number]> = createPaginator<
  VPCLatticePaginationConfiguration,
  ListServiceNetworksCommandInput,
  ListServiceNetworksCommandOutput,
  NonNullable<ListServiceNetworksCommandOutput["items"]>[number]
>(VPCLatticeClient, ListServiceNetworksCommand, "nextToken", "nextToken", "maxResults", "items");
