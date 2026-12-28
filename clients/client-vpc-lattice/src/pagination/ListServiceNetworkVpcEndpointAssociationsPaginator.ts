// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServiceNetworkVpcEndpointAssociationsCommand,
  ListServiceNetworkVpcEndpointAssociationsCommandInput,
  ListServiceNetworkVpcEndpointAssociationsCommandOutput,
} from "../commands/ListServiceNetworkVpcEndpointAssociationsCommand";
import { VPCLatticeClient } from "../VPCLatticeClient";
import type { VPCLatticePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceNetworkVpcEndpointAssociations: (
  config: VPCLatticePaginationConfiguration,
  input: ListServiceNetworkVpcEndpointAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceNetworkVpcEndpointAssociationsCommandOutput, NonNullable<ListServiceNetworkVpcEndpointAssociationsCommandOutput["items"]>[number]> = createPaginator<
  VPCLatticePaginationConfiguration,
  ListServiceNetworkVpcEndpointAssociationsCommandInput,
  ListServiceNetworkVpcEndpointAssociationsCommandOutput,
  NonNullable<ListServiceNetworkVpcEndpointAssociationsCommandOutput["items"]>[number]
>(VPCLatticeClient, ListServiceNetworkVpcEndpointAssociationsCommand, "nextToken", "nextToken", "maxResults", "items");
