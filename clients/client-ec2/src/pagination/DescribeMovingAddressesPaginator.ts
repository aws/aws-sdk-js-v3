// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMovingAddressesCommand,
  DescribeMovingAddressesCommandInput,
  DescribeMovingAddressesCommandOutput,
} from "../commands/DescribeMovingAddressesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMovingAddresses: (
  config: EC2PaginationConfiguration,
  input: DescribeMovingAddressesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMovingAddressesCommandOutput, NonNullable<DescribeMovingAddressesCommandOutput["MovingAddressStatuses"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeMovingAddressesCommandInput,
  DescribeMovingAddressesCommandOutput,
  NonNullable<DescribeMovingAddressesCommandOutput["MovingAddressStatuses"]>[number]
>(EC2Client, DescribeMovingAddressesCommand, "NextToken", "NextToken", "MaxResults", "MovingAddressStatuses");
