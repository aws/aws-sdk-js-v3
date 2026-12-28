// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReservedInstancesOfferingsCommand,
  DescribeReservedInstancesOfferingsCommandInput,
  DescribeReservedInstancesOfferingsCommandOutput,
} from "../commands/DescribeReservedInstancesOfferingsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReservedInstancesOfferings: (
  config: EC2PaginationConfiguration,
  input: DescribeReservedInstancesOfferingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReservedInstancesOfferingsCommandOutput, NonNullable<DescribeReservedInstancesOfferingsCommandOutput["ReservedInstancesOfferings"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeReservedInstancesOfferingsCommandInput,
  DescribeReservedInstancesOfferingsCommandOutput,
  NonNullable<DescribeReservedInstancesOfferingsCommandOutput["ReservedInstancesOfferings"]>[number]
>(EC2Client, DescribeReservedInstancesOfferingsCommand, "NextToken", "NextToken", "MaxResults", "ReservedInstancesOfferings");
