// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeOrderableClusterOptionsCommand,
  DescribeOrderableClusterOptionsCommandInput,
  DescribeOrderableClusterOptionsCommandOutput,
} from "../commands/DescribeOrderableClusterOptionsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeOrderableClusterOptions: (
  config: RedshiftPaginationConfiguration,
  input: DescribeOrderableClusterOptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeOrderableClusterOptionsCommandOutput, NonNullable<DescribeOrderableClusterOptionsCommandOutput["OrderableClusterOptions"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeOrderableClusterOptionsCommandInput,
  DescribeOrderableClusterOptionsCommandOutput,
  NonNullable<DescribeOrderableClusterOptionsCommandOutput["OrderableClusterOptions"]>[number]
>(RedshiftClient, DescribeOrderableClusterOptionsCommand, "Marker", "Marker", "MaxRecords", "OrderableClusterOptions");
