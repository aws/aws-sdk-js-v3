// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTransitGatewayAttachmentsCommand,
  DescribeTransitGatewayAttachmentsCommandInput,
  DescribeTransitGatewayAttachmentsCommandOutput,
} from "../commands/DescribeTransitGatewayAttachmentsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTransitGatewayAttachments: (
  config: EC2PaginationConfiguration,
  input: DescribeTransitGatewayAttachmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTransitGatewayAttachmentsCommandOutput, NonNullable<DescribeTransitGatewayAttachmentsCommandOutput["TransitGatewayAttachments"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeTransitGatewayAttachmentsCommandInput,
  DescribeTransitGatewayAttachmentsCommandOutput,
  NonNullable<DescribeTransitGatewayAttachmentsCommandOutput["TransitGatewayAttachments"]>[number]
>(EC2Client, DescribeTransitGatewayAttachmentsCommand, "NextToken", "NextToken", "MaxResults", "TransitGatewayAttachments");
