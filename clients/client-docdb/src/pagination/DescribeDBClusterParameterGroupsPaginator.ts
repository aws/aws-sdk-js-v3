// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterParameterGroupsCommand,
  DescribeDBClusterParameterGroupsCommandInput,
  DescribeDBClusterParameterGroupsCommandOutput,
} from "../commands/DescribeDBClusterParameterGroupsCommand";
import { DocDBClient } from "../DocDBClient";
import type { DocDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterParameterGroups: (
  config: DocDBPaginationConfiguration,
  input: DescribeDBClusterParameterGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterParameterGroupsCommandOutput, NonNullable<DescribeDBClusterParameterGroupsCommandOutput["DBClusterParameterGroups"]>[number]> = createPaginator<
  DocDBPaginationConfiguration,
  DescribeDBClusterParameterGroupsCommandInput,
  DescribeDBClusterParameterGroupsCommandOutput,
  NonNullable<DescribeDBClusterParameterGroupsCommandOutput["DBClusterParameterGroups"]>[number]
>(DocDBClient, DescribeDBClusterParameterGroupsCommand, "Marker", "Marker", "MaxRecords", "DBClusterParameterGroups");
