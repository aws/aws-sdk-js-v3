// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceEndpointAssociationsCommand,
  ListResourceEndpointAssociationsCommandInput,
  ListResourceEndpointAssociationsCommandOutput,
} from "../commands/ListResourceEndpointAssociationsCommand";
import { VPCLatticeClient } from "../VPCLatticeClient";
import type { VPCLatticePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceEndpointAssociations: (
  config: VPCLatticePaginationConfiguration,
  input: ListResourceEndpointAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceEndpointAssociationsCommandOutput, NonNullable<ListResourceEndpointAssociationsCommandOutput["items"]>[number]> = createPaginator<
  VPCLatticePaginationConfiguration,
  ListResourceEndpointAssociationsCommandInput,
  ListResourceEndpointAssociationsCommandOutput,
  NonNullable<ListResourceEndpointAssociationsCommandOutput["items"]>[number]
>(VPCLatticeClient, ListResourceEndpointAssociationsCommand, "nextToken", "nextToken", "maxResults", "items");
