// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeParameterGroupsCommand,
  DescribeParameterGroupsCommandInput,
  DescribeParameterGroupsCommandOutput,
} from "../commands/DescribeParameterGroupsCommand";
import { MemoryDBClient } from "../MemoryDBClient";
import type { MemoryDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeParameterGroups: (
  config: MemoryDBPaginationConfiguration,
  input: DescribeParameterGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeParameterGroupsCommandOutput, NonNullable<DescribeParameterGroupsCommandOutput["ParameterGroups"]>[number]> = createPaginator<
  MemoryDBPaginationConfiguration,
  DescribeParameterGroupsCommandInput,
  DescribeParameterGroupsCommandOutput,
  NonNullable<DescribeParameterGroupsCommandOutput["ParameterGroups"]>[number]
>(MemoryDBClient, DescribeParameterGroupsCommand, "NextToken", "NextToken", "MaxResults", "ParameterGroups");
