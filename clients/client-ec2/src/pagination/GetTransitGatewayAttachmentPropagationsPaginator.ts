// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetTransitGatewayAttachmentPropagationsCommand,
  GetTransitGatewayAttachmentPropagationsCommandInput,
  GetTransitGatewayAttachmentPropagationsCommandOutput,
} from "../commands/GetTransitGatewayAttachmentPropagationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTransitGatewayAttachmentPropagations: (
  config: EC2PaginationConfiguration,
  input: GetTransitGatewayAttachmentPropagationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTransitGatewayAttachmentPropagationsCommandOutput, NonNullable<GetTransitGatewayAttachmentPropagationsCommandOutput["TransitGatewayAttachmentPropagations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetTransitGatewayAttachmentPropagationsCommandInput,
  GetTransitGatewayAttachmentPropagationsCommandOutput,
  NonNullable<GetTransitGatewayAttachmentPropagationsCommandOutput["TransitGatewayAttachmentPropagations"]>[number]
>(EC2Client, GetTransitGatewayAttachmentPropagationsCommand, "NextToken", "NextToken", "MaxResults", "TransitGatewayAttachmentPropagations");
