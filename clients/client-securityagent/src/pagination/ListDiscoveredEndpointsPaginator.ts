// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDiscoveredEndpointsCommand,
  ListDiscoveredEndpointsCommandInput,
  ListDiscoveredEndpointsCommandOutput,
} from "../commands/ListDiscoveredEndpointsCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDiscoveredEndpoints: (
  config: SecurityAgentPaginationConfiguration,
  input: ListDiscoveredEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDiscoveredEndpointsCommandOutput, NonNullable<ListDiscoveredEndpointsCommandOutput["discoveredEndpoints"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListDiscoveredEndpointsCommandInput,
  ListDiscoveredEndpointsCommandOutput,
  NonNullable<ListDiscoveredEndpointsCommandOutput["discoveredEndpoints"]>[number]
>(SecurityAgentClient, ListDiscoveredEndpointsCommand, "nextToken", "nextToken", "maxResults", "discoveredEndpoints");
