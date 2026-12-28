// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOdbPeeringConnectionsCommand,
  ListOdbPeeringConnectionsCommandInput,
  ListOdbPeeringConnectionsCommandOutput,
} from "../commands/ListOdbPeeringConnectionsCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOdbPeeringConnections: (
  config: OdbPaginationConfiguration,
  input: ListOdbPeeringConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOdbPeeringConnectionsCommandOutput, NonNullable<ListOdbPeeringConnectionsCommandOutput["odbPeeringConnections"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListOdbPeeringConnectionsCommandInput,
  ListOdbPeeringConnectionsCommandOutput,
  NonNullable<ListOdbPeeringConnectionsCommandOutput["odbPeeringConnections"]>[number]
>(OdbClient, ListOdbPeeringConnectionsCommand, "nextToken", "nextToken", "maxResults", "odbPeeringConnections");
