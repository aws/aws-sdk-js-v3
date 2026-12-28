// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCapacityReservationFleetsCommand,
  DescribeCapacityReservationFleetsCommandInput,
  DescribeCapacityReservationFleetsCommandOutput,
} from "../commands/DescribeCapacityReservationFleetsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCapacityReservationFleets: (
  config: EC2PaginationConfiguration,
  input: DescribeCapacityReservationFleetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCapacityReservationFleetsCommandOutput, NonNullable<DescribeCapacityReservationFleetsCommandOutput["CapacityReservationFleets"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeCapacityReservationFleetsCommandInput,
  DescribeCapacityReservationFleetsCommandOutput,
  NonNullable<DescribeCapacityReservationFleetsCommandOutput["CapacityReservationFleets"]>[number]
>(EC2Client, DescribeCapacityReservationFleetsCommand, "NextToken", "NextToken", "MaxResults", "CapacityReservationFleets");
