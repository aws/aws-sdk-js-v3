// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstanceTypeOfferingsCommand,
  DescribeInstanceTypeOfferingsCommandInput,
  DescribeInstanceTypeOfferingsCommandOutput,
} from "../commands/DescribeInstanceTypeOfferingsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstanceTypeOfferings: (
  config: EC2PaginationConfiguration,
  input: DescribeInstanceTypeOfferingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstanceTypeOfferingsCommandOutput, NonNullable<DescribeInstanceTypeOfferingsCommandOutput["InstanceTypeOfferings"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeInstanceTypeOfferingsCommandInput,
  DescribeInstanceTypeOfferingsCommandOutput,
  NonNullable<DescribeInstanceTypeOfferingsCommandOutput["InstanceTypeOfferings"]>[number]
>(EC2Client, DescribeInstanceTypeOfferingsCommand, "NextToken", "NextToken", "MaxResults", "InstanceTypeOfferings");
