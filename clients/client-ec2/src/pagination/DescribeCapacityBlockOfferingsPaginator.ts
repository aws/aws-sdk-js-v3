// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCapacityBlockOfferingsCommand,
  DescribeCapacityBlockOfferingsCommandInput,
  DescribeCapacityBlockOfferingsCommandOutput,
} from "../commands/DescribeCapacityBlockOfferingsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCapacityBlockOfferings: (
  config: EC2PaginationConfiguration,
  input: DescribeCapacityBlockOfferingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCapacityBlockOfferingsCommandOutput, NonNullable<DescribeCapacityBlockOfferingsCommandOutput["CapacityBlockOfferings"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeCapacityBlockOfferingsCommandInput,
  DescribeCapacityBlockOfferingsCommandOutput,
  NonNullable<DescribeCapacityBlockOfferingsCommandOutput["CapacityBlockOfferings"]>[number]
>(EC2Client, DescribeCapacityBlockOfferingsCommand, "NextToken", "NextToken", "MaxResults", "CapacityBlockOfferings");
