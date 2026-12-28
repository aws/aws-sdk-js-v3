// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTableCommand,
  DescribeTableCommandInput,
  DescribeTableCommandOutput,
} from "../commands/DescribeTableCommand";
import { RedshiftDataClient } from "../RedshiftDataClient";
import type { RedshiftDataPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTable: (
  config: RedshiftDataPaginationConfiguration,
  input: DescribeTableCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTableCommandOutput, NonNullable<DescribeTableCommandOutput["ColumnList"]>[number]> = createPaginator<
  RedshiftDataPaginationConfiguration,
  DescribeTableCommandInput,
  DescribeTableCommandOutput,
  NonNullable<DescribeTableCommandOutput["ColumnList"]>[number]
>(RedshiftDataClient, DescribeTableCommand, "NextToken", "NextToken", "MaxResults", "ColumnList");
