// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBParameterGroupsCommand,
  DescribeDBParameterGroupsCommandInput,
  DescribeDBParameterGroupsCommandOutput,
} from "../commands/DescribeDBParameterGroupsCommand";
import { NeptuneClient } from "../NeptuneClient";
import type { NeptunePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBParameterGroups: (
  config: NeptunePaginationConfiguration,
  input: DescribeDBParameterGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBParameterGroupsCommandOutput, NonNullable<DescribeDBParameterGroupsCommandOutput["DBParameterGroups"]>[number]> = createPaginator<
  NeptunePaginationConfiguration,
  DescribeDBParameterGroupsCommandInput,
  DescribeDBParameterGroupsCommandOutput,
  NonNullable<DescribeDBParameterGroupsCommandOutput["DBParameterGroups"]>[number]
>(NeptuneClient, DescribeDBParameterGroupsCommand, "Marker", "Marker", "MaxRecords", "DBParameterGroups");
