// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServiceNetworkResourceAssociationsCommand,
  ListServiceNetworkResourceAssociationsCommandInput,
  ListServiceNetworkResourceAssociationsCommandOutput,
} from "../commands/ListServiceNetworkResourceAssociationsCommand";
import { VPCLatticeClient } from "../VPCLatticeClient";
import type { VPCLatticePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceNetworkResourceAssociations: (
  config: VPCLatticePaginationConfiguration,
  input: ListServiceNetworkResourceAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceNetworkResourceAssociationsCommandOutput, NonNullable<ListServiceNetworkResourceAssociationsCommandOutput["items"]>[number]> = createPaginator<
  VPCLatticePaginationConfiguration,
  ListServiceNetworkResourceAssociationsCommandInput,
  ListServiceNetworkResourceAssociationsCommandOutput,
  NonNullable<ListServiceNetworkResourceAssociationsCommandOutput["items"]>[number]
>(VPCLatticeClient, ListServiceNetworkResourceAssociationsCommand, "nextToken", "nextToken", "maxResults", "items");
