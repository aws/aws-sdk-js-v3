// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResponderGatewaysCommand,
  ListResponderGatewaysCommandInput,
  ListResponderGatewaysCommandOutput,
} from "../commands/ListResponderGatewaysCommand";
import { RTBFabricClient } from "../RTBFabricClient";
import type { RTBFabricPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResponderGateways: (
  config: RTBFabricPaginationConfiguration,
  input: ListResponderGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResponderGatewaysCommandOutput, NonNullable<ListResponderGatewaysCommandOutput["gatewayIds"]>[number]> = createPaginator<
  RTBFabricPaginationConfiguration,
  ListResponderGatewaysCommandInput,
  ListResponderGatewaysCommandOutput,
  NonNullable<ListResponderGatewaysCommandOutput["gatewayIds"]>[number]
>(RTBFabricClient, ListResponderGatewaysCommand, "nextToken", "nextToken", "maxResults", "gatewayIds");
