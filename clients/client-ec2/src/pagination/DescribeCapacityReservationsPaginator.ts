// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCapacityReservationsCommand,
  DescribeCapacityReservationsCommandInput,
  DescribeCapacityReservationsCommandOutput,
} from "../commands/DescribeCapacityReservationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCapacityReservations: (
  config: EC2PaginationConfiguration,
  input: DescribeCapacityReservationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCapacityReservationsCommandOutput, NonNullable<DescribeCapacityReservationsCommandOutput["CapacityReservations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeCapacityReservationsCommandInput,
  DescribeCapacityReservationsCommandOutput,
  NonNullable<DescribeCapacityReservationsCommandOutput["CapacityReservations"]>[number]
>(EC2Client, DescribeCapacityReservationsCommand, "NextToken", "NextToken", "MaxResults", "CapacityReservations");
