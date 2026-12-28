// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeParametersCommand,
  DescribeParametersCommandInput,
  DescribeParametersCommandOutput,
} from "../commands/DescribeParametersCommand";
import { MemoryDBClient } from "../MemoryDBClient";
import type { MemoryDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeParameters: (
  config: MemoryDBPaginationConfiguration,
  input: DescribeParametersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeParametersCommandOutput, NonNullable<DescribeParametersCommandOutput["Parameters"]>[number]> = createPaginator<
  MemoryDBPaginationConfiguration,
  DescribeParametersCommandInput,
  DescribeParametersCommandOutput,
  NonNullable<DescribeParametersCommandOutput["Parameters"]>[number]
>(MemoryDBClient, DescribeParametersCommand, "NextToken", "NextToken", "MaxResults", "Parameters");
