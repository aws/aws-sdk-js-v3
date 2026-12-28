// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBInstancesCommand,
  DescribeDBInstancesCommandInput,
  DescribeDBInstancesCommandOutput,
} from "../commands/DescribeDBInstancesCommand";
import { NeptuneClient } from "../NeptuneClient";
import type { NeptunePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBInstances: (
  config: NeptunePaginationConfiguration,
  input: DescribeDBInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBInstancesCommandOutput, NonNullable<DescribeDBInstancesCommandOutput["DBInstances"]>[number]> = createPaginator<
  NeptunePaginationConfiguration,
  DescribeDBInstancesCommandInput,
  DescribeDBInstancesCommandOutput,
  NonNullable<DescribeDBInstancesCommandOutput["DBInstances"]>[number]
>(NeptuneClient, DescribeDBInstancesCommand, "Marker", "Marker", "MaxRecords", "DBInstances");
