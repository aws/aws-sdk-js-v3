// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBParameterGroupsCommand,
  DescribeDBParameterGroupsCommandInput,
  DescribeDBParameterGroupsCommandOutput,
} from "../commands/DescribeDBParameterGroupsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBParameterGroups: (
  config: RDSPaginationConfiguration,
  input: DescribeDBParameterGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBParameterGroupsCommandOutput, NonNullable<DescribeDBParameterGroupsCommandOutput["DBParameterGroups"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBParameterGroupsCommandInput,
  DescribeDBParameterGroupsCommandOutput,
  NonNullable<DescribeDBParameterGroupsCommandOutput["DBParameterGroups"]>[number]
>(RDSClient, DescribeDBParameterGroupsCommand, "Marker", "Marker", "MaxRecords", "DBParameterGroups");
