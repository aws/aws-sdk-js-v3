// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReservedDBInstancesOfferingsCommand,
  DescribeReservedDBInstancesOfferingsCommandInput,
  DescribeReservedDBInstancesOfferingsCommandOutput,
} from "../commands/DescribeReservedDBInstancesOfferingsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReservedDBInstancesOfferings: (
  config: RDSPaginationConfiguration,
  input: DescribeReservedDBInstancesOfferingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReservedDBInstancesOfferingsCommandOutput, NonNullable<DescribeReservedDBInstancesOfferingsCommandOutput["ReservedDBInstancesOfferings"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeReservedDBInstancesOfferingsCommandInput,
  DescribeReservedDBInstancesOfferingsCommandOutput,
  NonNullable<DescribeReservedDBInstancesOfferingsCommandOutput["ReservedDBInstancesOfferings"]>[number]
>(RDSClient, DescribeReservedDBInstancesOfferingsCommand, "Marker", "Marker", "MaxRecords", "ReservedDBInstancesOfferings");
