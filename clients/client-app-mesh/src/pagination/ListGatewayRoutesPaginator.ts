// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppMeshClient } from "../AppMeshClient";
import {
  ListGatewayRoutesCommand,
  ListGatewayRoutesCommandInput,
  ListGatewayRoutesCommandOutput,
} from "../commands/ListGatewayRoutesCommand";
import type { AppMeshPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGatewayRoutes: (
  config: AppMeshPaginationConfiguration,
  input: ListGatewayRoutesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGatewayRoutesCommandOutput, NonNullable<ListGatewayRoutesCommandOutput["gatewayRoutes"]>[number]> = createPaginator<
  AppMeshPaginationConfiguration,
  ListGatewayRoutesCommandInput,
  ListGatewayRoutesCommandOutput,
  NonNullable<ListGatewayRoutesCommandOutput["gatewayRoutes"]>[number]
>(AppMeshClient, ListGatewayRoutesCommand, "nextToken", "nextToken", "limit", "gatewayRoutes");
