// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeOrderableDBInstanceOptionsCommand,
  DescribeOrderableDBInstanceOptionsCommandInput,
  DescribeOrderableDBInstanceOptionsCommandOutput,
} from "../commands/DescribeOrderableDBInstanceOptionsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeOrderableDBInstanceOptions: (
  config: RDSPaginationConfiguration,
  input: DescribeOrderableDBInstanceOptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeOrderableDBInstanceOptionsCommandOutput, NonNullable<DescribeOrderableDBInstanceOptionsCommandOutput["OrderableDBInstanceOptions"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeOrderableDBInstanceOptionsCommandInput,
  DescribeOrderableDBInstanceOptionsCommandOutput,
  NonNullable<DescribeOrderableDBInstanceOptionsCommandOutput["OrderableDBInstanceOptions"]>[number]
>(RDSClient, DescribeOrderableDBInstanceOptionsCommand, "Marker", "Marker", "MaxRecords", "OrderableDBInstanceOptions");
