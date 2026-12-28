// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomRoutingPortMappingsCommand,
  ListCustomRoutingPortMappingsCommandInput,
  ListCustomRoutingPortMappingsCommandOutput,
} from "../commands/ListCustomRoutingPortMappingsCommand";
import { GlobalAcceleratorClient } from "../GlobalAcceleratorClient";
import type { GlobalAcceleratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomRoutingPortMappings: (
  config: GlobalAcceleratorPaginationConfiguration,
  input: ListCustomRoutingPortMappingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomRoutingPortMappingsCommandOutput, NonNullable<ListCustomRoutingPortMappingsCommandOutput["PortMappings"]>[number]> = createPaginator<
  GlobalAcceleratorPaginationConfiguration,
  ListCustomRoutingPortMappingsCommandInput,
  ListCustomRoutingPortMappingsCommandOutput,
  NonNullable<ListCustomRoutingPortMappingsCommandOutput["PortMappings"]>[number]
>(GlobalAcceleratorClient, ListCustomRoutingPortMappingsCommand, "NextToken", "NextToken", "MaxResults", "PortMappings");
