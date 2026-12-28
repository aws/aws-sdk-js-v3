// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGatewayRoutesCommand,
  ListGatewayRoutesCommandInput,
  ListGatewayRoutesCommandOutput,
} from "../commands/ListGatewayRoutesCommand";
import { ECSClient } from "../ECSClient";
import type { ECSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGatewayRoutes: (
  config: ECSPaginationConfiguration,
  input: ListGatewayRoutesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGatewayRoutesCommandOutput, NonNullable<ListGatewayRoutesCommandOutput["gatewayRoutes"]>[number]> = createPaginator<
  ECSPaginationConfiguration,
  ListGatewayRoutesCommandInput,
  ListGatewayRoutesCommandOutput,
  NonNullable<ListGatewayRoutesCommandOutput["gatewayRoutes"]>[number]
>(ECSClient, ListGatewayRoutesCommand, "nextToken", "nextToken", "maxResults", "gatewayRoutes");
