// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReservedDBInstancesCommand,
  DescribeReservedDBInstancesCommandInput,
  DescribeReservedDBInstancesCommandOutput,
} from "../commands/DescribeReservedDBInstancesCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReservedDBInstances: (
  config: RDSPaginationConfiguration,
  input: DescribeReservedDBInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReservedDBInstancesCommandOutput, NonNullable<DescribeReservedDBInstancesCommandOutput["ReservedDBInstances"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeReservedDBInstancesCommandInput,
  DescribeReservedDBInstancesCommandOutput,
  NonNullable<DescribeReservedDBInstancesCommandOutput["ReservedDBInstances"]>[number]
>(RDSClient, DescribeReservedDBInstancesCommand, "Marker", "Marker", "MaxRecords", "ReservedDBInstances");
