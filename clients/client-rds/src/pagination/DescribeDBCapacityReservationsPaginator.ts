// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBCapacityReservationsCommand,
  DescribeDBCapacityReservationsCommandInput,
  DescribeDBCapacityReservationsCommandOutput,
} from "../commands/DescribeDBCapacityReservationsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBCapacityReservations: (
  config: RDSPaginationConfiguration,
  input: DescribeDBCapacityReservationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBCapacityReservationsCommandOutput, NonNullable<DescribeDBCapacityReservationsCommandOutput["DBCapacityReservations"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBCapacityReservationsCommandInput,
  DescribeDBCapacityReservationsCommandOutput,
  NonNullable<DescribeDBCapacityReservationsCommandOutput["DBCapacityReservations"]>[number]
>(RDSClient, DescribeDBCapacityReservationsCommand, "Marker", "Marker", "MaxRecords", "DBCapacityReservations");
