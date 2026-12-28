// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetTransitGatewayRouteTablePropagationsCommand,
  GetTransitGatewayRouteTablePropagationsCommandInput,
  GetTransitGatewayRouteTablePropagationsCommandOutput,
} from "../commands/GetTransitGatewayRouteTablePropagationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTransitGatewayRouteTablePropagations: (
  config: EC2PaginationConfiguration,
  input: GetTransitGatewayRouteTablePropagationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTransitGatewayRouteTablePropagationsCommandOutput, NonNullable<GetTransitGatewayRouteTablePropagationsCommandOutput["TransitGatewayRouteTablePropagations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetTransitGatewayRouteTablePropagationsCommandInput,
  GetTransitGatewayRouteTablePropagationsCommandOutput,
  NonNullable<GetTransitGatewayRouteTablePropagationsCommandOutput["TransitGatewayRouteTablePropagations"]>[number]
>(EC2Client, GetTransitGatewayRouteTablePropagationsCommand, "NextToken", "NextToken", "MaxResults", "TransitGatewayRouteTablePropagations");
