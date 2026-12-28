// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServiceNetworkVpcAssociationsCommand,
  ListServiceNetworkVpcAssociationsCommandInput,
  ListServiceNetworkVpcAssociationsCommandOutput,
} from "../commands/ListServiceNetworkVpcAssociationsCommand";
import { VPCLatticeClient } from "../VPCLatticeClient";
import type { VPCLatticePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceNetworkVpcAssociations: (
  config: VPCLatticePaginationConfiguration,
  input: ListServiceNetworkVpcAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceNetworkVpcAssociationsCommandOutput, NonNullable<ListServiceNetworkVpcAssociationsCommandOutput["items"]>[number]> = createPaginator<
  VPCLatticePaginationConfiguration,
  ListServiceNetworkVpcAssociationsCommandInput,
  ListServiceNetworkVpcAssociationsCommandOutput,
  NonNullable<ListServiceNetworkVpcAssociationsCommandOutput["items"]>[number]
>(VPCLatticeClient, ListServiceNetworkVpcAssociationsCommand, "nextToken", "nextToken", "maxResults", "items");
