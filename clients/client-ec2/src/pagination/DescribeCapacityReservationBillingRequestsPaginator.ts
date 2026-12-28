// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCapacityReservationBillingRequestsCommand,
  DescribeCapacityReservationBillingRequestsCommandInput,
  DescribeCapacityReservationBillingRequestsCommandOutput,
} from "../commands/DescribeCapacityReservationBillingRequestsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCapacityReservationBillingRequests: (
  config: EC2PaginationConfiguration,
  input: DescribeCapacityReservationBillingRequestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCapacityReservationBillingRequestsCommandOutput, NonNullable<DescribeCapacityReservationBillingRequestsCommandOutput["CapacityReservationBillingRequests"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeCapacityReservationBillingRequestsCommandInput,
  DescribeCapacityReservationBillingRequestsCommandOutput,
  NonNullable<DescribeCapacityReservationBillingRequestsCommandOutput["CapacityReservationBillingRequests"]>[number]
>(EC2Client, DescribeCapacityReservationBillingRequestsCommand, "NextToken", "NextToken", "MaxResults", "CapacityReservationBillingRequests");
