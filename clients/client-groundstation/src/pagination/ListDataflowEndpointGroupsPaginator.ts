// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataflowEndpointGroupsCommand,
  ListDataflowEndpointGroupsCommandInput,
  ListDataflowEndpointGroupsCommandOutput,
} from "../commands/ListDataflowEndpointGroupsCommand";
import { GroundStationClient } from "../GroundStationClient";
import type { GroundStationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataflowEndpointGroups: (
  config: GroundStationPaginationConfiguration,
  input: ListDataflowEndpointGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataflowEndpointGroupsCommandOutput, NonNullable<ListDataflowEndpointGroupsCommandOutput["dataflowEndpointGroupList"]>[number]> = createPaginator<
  GroundStationPaginationConfiguration,
  ListDataflowEndpointGroupsCommandInput,
  ListDataflowEndpointGroupsCommandOutput,
  NonNullable<ListDataflowEndpointGroupsCommandOutput["dataflowEndpointGroupList"]>[number]
>(GroundStationClient, ListDataflowEndpointGroupsCommand, "nextToken", "nextToken", "maxResults", "dataflowEndpointGroupList");
