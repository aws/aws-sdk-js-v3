// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBSubnetGroupsCommand,
  DescribeDBSubnetGroupsCommandInput,
  DescribeDBSubnetGroupsCommandOutput,
} from "../commands/DescribeDBSubnetGroupsCommand";
import { NeptuneClient } from "../NeptuneClient";
import type { NeptunePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBSubnetGroups: (
  config: NeptunePaginationConfiguration,
  input: DescribeDBSubnetGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBSubnetGroupsCommandOutput, NonNullable<DescribeDBSubnetGroupsCommandOutput["DBSubnetGroups"]>[number]> = createPaginator<
  NeptunePaginationConfiguration,
  DescribeDBSubnetGroupsCommandInput,
  DescribeDBSubnetGroupsCommandOutput,
  NonNullable<DescribeDBSubnetGroupsCommandOutput["DBSubnetGroups"]>[number]
>(NeptuneClient, DescribeDBSubnetGroupsCommand, "Marker", "Marker", "MaxRecords", "DBSubnetGroups");
