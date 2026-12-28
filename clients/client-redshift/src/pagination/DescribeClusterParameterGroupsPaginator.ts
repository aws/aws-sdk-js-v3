// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClusterParameterGroupsCommand,
  DescribeClusterParameterGroupsCommandInput,
  DescribeClusterParameterGroupsCommandOutput,
} from "../commands/DescribeClusterParameterGroupsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClusterParameterGroups: (
  config: RedshiftPaginationConfiguration,
  input: DescribeClusterParameterGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClusterParameterGroupsCommandOutput, NonNullable<DescribeClusterParameterGroupsCommandOutput["ParameterGroups"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeClusterParameterGroupsCommandInput,
  DescribeClusterParameterGroupsCommandOutput,
  NonNullable<DescribeClusterParameterGroupsCommandOutput["ParameterGroups"]>[number]
>(RedshiftClient, DescribeClusterParameterGroupsCommand, "Marker", "Marker", "MaxRecords", "ParameterGroups");
