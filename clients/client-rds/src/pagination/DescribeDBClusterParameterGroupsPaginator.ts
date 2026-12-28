// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterParameterGroupsCommand,
  DescribeDBClusterParameterGroupsCommandInput,
  DescribeDBClusterParameterGroupsCommandOutput,
} from "../commands/DescribeDBClusterParameterGroupsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterParameterGroups: (
  config: RDSPaginationConfiguration,
  input: DescribeDBClusterParameterGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterParameterGroupsCommandOutput, NonNullable<DescribeDBClusterParameterGroupsCommandOutput["DBClusterParameterGroups"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterParameterGroupsCommandInput,
  DescribeDBClusterParameterGroupsCommandOutput,
  NonNullable<DescribeDBClusterParameterGroupsCommandOutput["DBClusterParameterGroups"]>[number]
>(RDSClient, DescribeDBClusterParameterGroupsCommand, "Marker", "Marker", "MaxRecords", "DBClusterParameterGroups");
