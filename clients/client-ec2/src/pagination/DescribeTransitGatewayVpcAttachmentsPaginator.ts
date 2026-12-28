// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTransitGatewayVpcAttachmentsCommand,
  DescribeTransitGatewayVpcAttachmentsCommandInput,
  DescribeTransitGatewayVpcAttachmentsCommandOutput,
} from "../commands/DescribeTransitGatewayVpcAttachmentsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTransitGatewayVpcAttachments: (
  config: EC2PaginationConfiguration,
  input: DescribeTransitGatewayVpcAttachmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTransitGatewayVpcAttachmentsCommandOutput, NonNullable<DescribeTransitGatewayVpcAttachmentsCommandOutput["TransitGatewayVpcAttachments"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeTransitGatewayVpcAttachmentsCommandInput,
  DescribeTransitGatewayVpcAttachmentsCommandOutput,
  NonNullable<DescribeTransitGatewayVpcAttachmentsCommandOutput["TransitGatewayVpcAttachments"]>[number]
>(EC2Client, DescribeTransitGatewayVpcAttachmentsCommand, "NextToken", "NextToken", "MaxResults", "TransitGatewayVpcAttachments");
