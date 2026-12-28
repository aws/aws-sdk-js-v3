// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServiceNetworkServiceAssociationsCommand,
  ListServiceNetworkServiceAssociationsCommandInput,
  ListServiceNetworkServiceAssociationsCommandOutput,
} from "../commands/ListServiceNetworkServiceAssociationsCommand";
import { VPCLatticeClient } from "../VPCLatticeClient";
import type { VPCLatticePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceNetworkServiceAssociations: (
  config: VPCLatticePaginationConfiguration,
  input: ListServiceNetworkServiceAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceNetworkServiceAssociationsCommandOutput, NonNullable<ListServiceNetworkServiceAssociationsCommandOutput["items"]>[number]> = createPaginator<
  VPCLatticePaginationConfiguration,
  ListServiceNetworkServiceAssociationsCommandInput,
  ListServiceNetworkServiceAssociationsCommandOutput,
  NonNullable<ListServiceNetworkServiceAssociationsCommandOutput["items"]>[number]
>(VPCLatticeClient, ListServiceNetworkServiceAssociationsCommand, "nextToken", "nextToken", "maxResults", "items");
