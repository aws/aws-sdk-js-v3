// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRequesterGatewaysCommand,
  ListRequesterGatewaysCommandInput,
  ListRequesterGatewaysCommandOutput,
} from "../commands/ListRequesterGatewaysCommand";
import { RTBFabricClient } from "../RTBFabricClient";
import type { RTBFabricPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRequesterGateways: (
  config: RTBFabricPaginationConfiguration,
  input: ListRequesterGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRequesterGatewaysCommandOutput, NonNullable<ListRequesterGatewaysCommandOutput["gatewayIds"]>[number]> = createPaginator<
  RTBFabricPaginationConfiguration,
  ListRequesterGatewaysCommandInput,
  ListRequesterGatewaysCommandOutput,
  NonNullable<ListRequesterGatewaysCommandOutput["gatewayIds"]>[number]
>(RTBFabricClient, ListRequesterGatewaysCommand, "nextToken", "nextToken", "maxResults", "gatewayIds");
