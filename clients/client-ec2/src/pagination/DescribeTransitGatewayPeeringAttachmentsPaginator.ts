// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTransitGatewayPeeringAttachmentsCommand,
  DescribeTransitGatewayPeeringAttachmentsCommandInput,
  DescribeTransitGatewayPeeringAttachmentsCommandOutput,
} from "../commands/DescribeTransitGatewayPeeringAttachmentsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTransitGatewayPeeringAttachments: (
  config: EC2PaginationConfiguration,
  input: DescribeTransitGatewayPeeringAttachmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTransitGatewayPeeringAttachmentsCommandOutput, NonNullable<DescribeTransitGatewayPeeringAttachmentsCommandOutput["TransitGatewayPeeringAttachments"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeTransitGatewayPeeringAttachmentsCommandInput,
  DescribeTransitGatewayPeeringAttachmentsCommandOutput,
  NonNullable<DescribeTransitGatewayPeeringAttachmentsCommandOutput["TransitGatewayPeeringAttachments"]>[number]
>(EC2Client, DescribeTransitGatewayPeeringAttachmentsCommand, "NextToken", "NextToken", "MaxResults", "TransitGatewayPeeringAttachments");
