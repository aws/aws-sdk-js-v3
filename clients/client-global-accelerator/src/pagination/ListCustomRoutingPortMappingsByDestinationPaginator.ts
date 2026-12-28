// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomRoutingPortMappingsByDestinationCommand,
  ListCustomRoutingPortMappingsByDestinationCommandInput,
  ListCustomRoutingPortMappingsByDestinationCommandOutput,
} from "../commands/ListCustomRoutingPortMappingsByDestinationCommand";
import { GlobalAcceleratorClient } from "../GlobalAcceleratorClient";
import type { GlobalAcceleratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomRoutingPortMappingsByDestination: (
  config: GlobalAcceleratorPaginationConfiguration,
  input: ListCustomRoutingPortMappingsByDestinationCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomRoutingPortMappingsByDestinationCommandOutput, NonNullable<ListCustomRoutingPortMappingsByDestinationCommandOutput["DestinationPortMappings"]>[number]> = createPaginator<
  GlobalAcceleratorPaginationConfiguration,
  ListCustomRoutingPortMappingsByDestinationCommandInput,
  ListCustomRoutingPortMappingsByDestinationCommandOutput,
  NonNullable<ListCustomRoutingPortMappingsByDestinationCommandOutput["DestinationPortMappings"]>[number]
>(GlobalAcceleratorClient, ListCustomRoutingPortMappingsByDestinationCommand, "NextToken", "NextToken", "MaxResults", "DestinationPortMappings");
