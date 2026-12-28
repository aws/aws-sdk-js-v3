// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEndpointGroupsCommand,
  ListEndpointGroupsCommandInput,
  ListEndpointGroupsCommandOutput,
} from "../commands/ListEndpointGroupsCommand";
import { GlobalAcceleratorClient } from "../GlobalAcceleratorClient";
import type { GlobalAcceleratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEndpointGroups: (
  config: GlobalAcceleratorPaginationConfiguration,
  input: ListEndpointGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEndpointGroupsCommandOutput, NonNullable<ListEndpointGroupsCommandOutput["EndpointGroups"]>[number]> = createPaginator<
  GlobalAcceleratorPaginationConfiguration,
  ListEndpointGroupsCommandInput,
  ListEndpointGroupsCommandOutput,
  NonNullable<ListEndpointGroupsCommandOutput["EndpointGroups"]>[number]
>(GlobalAcceleratorClient, ListEndpointGroupsCommand, "NextToken", "NextToken", "MaxResults", "EndpointGroups");
