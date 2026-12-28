// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterParametersCommand,
  DescribeDBClusterParametersCommandInput,
  DescribeDBClusterParametersCommandOutput,
} from "../commands/DescribeDBClusterParametersCommand";
import { NeptuneClient } from "../NeptuneClient";
import type { NeptunePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterParameters: (
  config: NeptunePaginationConfiguration,
  input: DescribeDBClusterParametersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterParametersCommandOutput, NonNullable<DescribeDBClusterParametersCommandOutput["Parameters"]>[number]> = createPaginator<
  NeptunePaginationConfiguration,
  DescribeDBClusterParametersCommandInput,
  DescribeDBClusterParametersCommandOutput,
  NonNullable<DescribeDBClusterParametersCommandOutput["Parameters"]>[number]
>(NeptuneClient, DescribeDBClusterParametersCommand, "Marker", "Marker", "MaxRecords", "Parameters");
