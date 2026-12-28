// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBInstancesCommand,
  DescribeDBInstancesCommandInput,
  DescribeDBInstancesCommandOutput,
} from "../commands/DescribeDBInstancesCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBInstances: (
  config: RDSPaginationConfiguration,
  input: DescribeDBInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBInstancesCommandOutput, NonNullable<DescribeDBInstancesCommandOutput["DBInstances"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBInstancesCommandInput,
  DescribeDBInstancesCommandOutput,
  NonNullable<DescribeDBInstancesCommandOutput["DBInstances"]>[number]
>(RDSClient, DescribeDBInstancesCommand, "Marker", "Marker", "MaxRecords", "DBInstances");
