// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeOrderableDBInstanceOptionsCommand,
  DescribeOrderableDBInstanceOptionsCommandInput,
  DescribeOrderableDBInstanceOptionsCommandOutput,
} from "../commands/DescribeOrderableDBInstanceOptionsCommand";
import { NeptuneClient } from "../NeptuneClient";
import type { NeptunePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeOrderableDBInstanceOptions: (
  config: NeptunePaginationConfiguration,
  input: DescribeOrderableDBInstanceOptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeOrderableDBInstanceOptionsCommandOutput, NonNullable<DescribeOrderableDBInstanceOptionsCommandOutput["OrderableDBInstanceOptions"]>[number]> = createPaginator<
  NeptunePaginationConfiguration,
  DescribeOrderableDBInstanceOptionsCommandInput,
  DescribeOrderableDBInstanceOptionsCommandOutput,
  NonNullable<DescribeOrderableDBInstanceOptionsCommandOutput["OrderableDBInstanceOptions"]>[number]
>(NeptuneClient, DescribeOrderableDBInstanceOptionsCommand, "Marker", "Marker", "MaxRecords", "OrderableDBInstanceOptions");
