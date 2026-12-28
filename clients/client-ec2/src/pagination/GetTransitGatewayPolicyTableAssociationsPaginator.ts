// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetTransitGatewayPolicyTableAssociationsCommand,
  GetTransitGatewayPolicyTableAssociationsCommandInput,
  GetTransitGatewayPolicyTableAssociationsCommandOutput,
} from "../commands/GetTransitGatewayPolicyTableAssociationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTransitGatewayPolicyTableAssociations: (
  config: EC2PaginationConfiguration,
  input: GetTransitGatewayPolicyTableAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTransitGatewayPolicyTableAssociationsCommandOutput, NonNullable<GetTransitGatewayPolicyTableAssociationsCommandOutput["Associations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetTransitGatewayPolicyTableAssociationsCommandInput,
  GetTransitGatewayPolicyTableAssociationsCommandOutput,
  NonNullable<GetTransitGatewayPolicyTableAssociationsCommandOutput["Associations"]>[number]
>(EC2Client, GetTransitGatewayPolicyTableAssociationsCommand, "NextToken", "NextToken", "MaxResults", "Associations");
