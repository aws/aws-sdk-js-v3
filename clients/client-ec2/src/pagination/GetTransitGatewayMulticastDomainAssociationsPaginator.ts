// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetTransitGatewayMulticastDomainAssociationsCommand,
  GetTransitGatewayMulticastDomainAssociationsCommandInput,
  GetTransitGatewayMulticastDomainAssociationsCommandOutput,
} from "../commands/GetTransitGatewayMulticastDomainAssociationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTransitGatewayMulticastDomainAssociations: (
  config: EC2PaginationConfiguration,
  input: GetTransitGatewayMulticastDomainAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTransitGatewayMulticastDomainAssociationsCommandOutput, NonNullable<GetTransitGatewayMulticastDomainAssociationsCommandOutput["MulticastDomainAssociations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetTransitGatewayMulticastDomainAssociationsCommandInput,
  GetTransitGatewayMulticastDomainAssociationsCommandOutput,
  NonNullable<GetTransitGatewayMulticastDomainAssociationsCommandOutput["MulticastDomainAssociations"]>[number]
>(EC2Client, GetTransitGatewayMulticastDomainAssociationsCommand, "NextToken", "NextToken", "MaxResults", "MulticastDomainAssociations");
