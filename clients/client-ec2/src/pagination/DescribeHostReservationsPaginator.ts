// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeHostReservationsCommand,
  DescribeHostReservationsCommandInput,
  DescribeHostReservationsCommandOutput,
} from "../commands/DescribeHostReservationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeHostReservations: (
  config: EC2PaginationConfiguration,
  input: DescribeHostReservationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeHostReservationsCommandOutput, NonNullable<DescribeHostReservationsCommandOutput["HostReservationSet"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeHostReservationsCommandInput,
  DescribeHostReservationsCommandOutput,
  NonNullable<DescribeHostReservationsCommandOutput["HostReservationSet"]>[number]
>(EC2Client, DescribeHostReservationsCommand, "NextToken", "NextToken", "MaxResults", "HostReservationSet");
