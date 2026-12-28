// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSubnetGroupsCommand,
  DescribeSubnetGroupsCommandInput,
  DescribeSubnetGroupsCommandOutput,
} from "../commands/DescribeSubnetGroupsCommand";
import { MemoryDBClient } from "../MemoryDBClient";
import type { MemoryDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSubnetGroups: (
  config: MemoryDBPaginationConfiguration,
  input: DescribeSubnetGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSubnetGroupsCommandOutput, NonNullable<DescribeSubnetGroupsCommandOutput["SubnetGroups"]>[number]> = createPaginator<
  MemoryDBPaginationConfiguration,
  DescribeSubnetGroupsCommandInput,
  DescribeSubnetGroupsCommandOutput,
  NonNullable<DescribeSubnetGroupsCommandOutput["SubnetGroups"]>[number]
>(MemoryDBClient, DescribeSubnetGroupsCommand, "NextToken", "NextToken", "MaxResults", "SubnetGroups");
