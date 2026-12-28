// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomRoutingEndpointGroupsCommand,
  ListCustomRoutingEndpointGroupsCommandInput,
  ListCustomRoutingEndpointGroupsCommandOutput,
} from "../commands/ListCustomRoutingEndpointGroupsCommand";
import { GlobalAcceleratorClient } from "../GlobalAcceleratorClient";
import type { GlobalAcceleratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomRoutingEndpointGroups: (
  config: GlobalAcceleratorPaginationConfiguration,
  input: ListCustomRoutingEndpointGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomRoutingEndpointGroupsCommandOutput, NonNullable<ListCustomRoutingEndpointGroupsCommandOutput["EndpointGroups"]>[number]> = createPaginator<
  GlobalAcceleratorPaginationConfiguration,
  ListCustomRoutingEndpointGroupsCommandInput,
  ListCustomRoutingEndpointGroupsCommandOutput,
  NonNullable<ListCustomRoutingEndpointGroupsCommandOutput["EndpointGroups"]>[number]
>(GlobalAcceleratorClient, ListCustomRoutingEndpointGroupsCommand, "NextToken", "NextToken", "MaxResults", "EndpointGroups");
