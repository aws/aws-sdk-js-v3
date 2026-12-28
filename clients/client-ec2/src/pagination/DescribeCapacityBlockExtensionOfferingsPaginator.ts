// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCapacityBlockExtensionOfferingsCommand,
  DescribeCapacityBlockExtensionOfferingsCommandInput,
  DescribeCapacityBlockExtensionOfferingsCommandOutput,
} from "../commands/DescribeCapacityBlockExtensionOfferingsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCapacityBlockExtensionOfferings: (
  config: EC2PaginationConfiguration,
  input: DescribeCapacityBlockExtensionOfferingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCapacityBlockExtensionOfferingsCommandOutput, NonNullable<DescribeCapacityBlockExtensionOfferingsCommandOutput["CapacityBlockExtensionOfferings"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeCapacityBlockExtensionOfferingsCommandInput,
  DescribeCapacityBlockExtensionOfferingsCommandOutput,
  NonNullable<DescribeCapacityBlockExtensionOfferingsCommandOutput["CapacityBlockExtensionOfferings"]>[number]
>(EC2Client, DescribeCapacityBlockExtensionOfferingsCommand, "NextToken", "NextToken", "MaxResults", "CapacityBlockExtensionOfferings");
