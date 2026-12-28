// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBInstancesCommand,
  DescribeDBInstancesCommandInput,
  DescribeDBInstancesCommandOutput,
} from "../commands/DescribeDBInstancesCommand";
import { DocDBClient } from "../DocDBClient";
import type { DocDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBInstances: (
  config: DocDBPaginationConfiguration,
  input: DescribeDBInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBInstancesCommandOutput, NonNullable<DescribeDBInstancesCommandOutput["DBInstances"]>[number]> = createPaginator<
  DocDBPaginationConfiguration,
  DescribeDBInstancesCommandInput,
  DescribeDBInstancesCommandOutput,
  NonNullable<DescribeDBInstancesCommandOutput["DBInstances"]>[number]
>(DocDBClient, DescribeDBInstancesCommand, "Marker", "Marker", "MaxRecords", "DBInstances");
