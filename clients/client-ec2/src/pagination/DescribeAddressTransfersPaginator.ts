// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAddressTransfersCommand,
  DescribeAddressTransfersCommandInput,
  DescribeAddressTransfersCommandOutput,
} from "../commands/DescribeAddressTransfersCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAddressTransfers: (
  config: EC2PaginationConfiguration,
  input: DescribeAddressTransfersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAddressTransfersCommandOutput, NonNullable<DescribeAddressTransfersCommandOutput["AddressTransfers"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeAddressTransfersCommandInput,
  DescribeAddressTransfersCommandOutput,
  NonNullable<DescribeAddressTransfersCommandOutput["AddressTransfers"]>[number]
>(EC2Client, DescribeAddressTransfersCommand, "NextToken", "NextToken", "MaxResults", "AddressTransfers");
