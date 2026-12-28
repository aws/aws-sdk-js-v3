// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetTransitGatewayRouteTableAssociationsCommand,
  GetTransitGatewayRouteTableAssociationsCommandInput,
  GetTransitGatewayRouteTableAssociationsCommandOutput,
} from "../commands/GetTransitGatewayRouteTableAssociationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTransitGatewayRouteTableAssociations: (
  config: EC2PaginationConfiguration,
  input: GetTransitGatewayRouteTableAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTransitGatewayRouteTableAssociationsCommandOutput, NonNullable<GetTransitGatewayRouteTableAssociationsCommandOutput["Associations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetTransitGatewayRouteTableAssociationsCommandInput,
  GetTransitGatewayRouteTableAssociationsCommandOutput,
  NonNullable<GetTransitGatewayRouteTableAssociationsCommandOutput["Associations"]>[number]
>(EC2Client, GetTransitGatewayRouteTableAssociationsCommand, "NextToken", "NextToken", "MaxResults", "Associations");
