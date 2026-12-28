// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterParameterGroupsCommand,
  DescribeDBClusterParameterGroupsCommandInput,
  DescribeDBClusterParameterGroupsCommandOutput,
} from "../commands/DescribeDBClusterParameterGroupsCommand";
import { NeptuneClient } from "../NeptuneClient";
import type { NeptunePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterParameterGroups: (
  config: NeptunePaginationConfiguration,
  input: DescribeDBClusterParameterGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterParameterGroupsCommandOutput, NonNullable<DescribeDBClusterParameterGroupsCommandOutput["DBClusterParameterGroups"]>[number]> = createPaginator<
  NeptunePaginationConfiguration,
  DescribeDBClusterParameterGroupsCommandInput,
  DescribeDBClusterParameterGroupsCommandOutput,
  NonNullable<DescribeDBClusterParameterGroupsCommandOutput["DBClusterParameterGroups"]>[number]
>(NeptuneClient, DescribeDBClusterParameterGroupsCommand, "Marker", "Marker", "MaxRecords", "DBClusterParameterGroups");
