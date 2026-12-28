// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterParametersCommand,
  DescribeDBClusterParametersCommandInput,
  DescribeDBClusterParametersCommandOutput,
} from "../commands/DescribeDBClusterParametersCommand";
import { DocDBClient } from "../DocDBClient";
import type { DocDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterParameters: (
  config: DocDBPaginationConfiguration,
  input: DescribeDBClusterParametersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterParametersCommandOutput, NonNullable<DescribeDBClusterParametersCommandOutput["Parameters"]>[number]> = createPaginator<
  DocDBPaginationConfiguration,
  DescribeDBClusterParametersCommandInput,
  DescribeDBClusterParametersCommandOutput,
  NonNullable<DescribeDBClusterParametersCommandOutput["Parameters"]>[number]
>(DocDBClient, DescribeDBClusterParametersCommand, "Marker", "Marker", "MaxRecords", "Parameters");
