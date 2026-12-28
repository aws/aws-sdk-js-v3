// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBSubnetGroupsCommand,
  DescribeDBSubnetGroupsCommandInput,
  DescribeDBSubnetGroupsCommandOutput,
} from "../commands/DescribeDBSubnetGroupsCommand";
import { DocDBClient } from "../DocDBClient";
import type { DocDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBSubnetGroups: (
  config: DocDBPaginationConfiguration,
  input: DescribeDBSubnetGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBSubnetGroupsCommandOutput, NonNullable<DescribeDBSubnetGroupsCommandOutput["DBSubnetGroups"]>[number]> = createPaginator<
  DocDBPaginationConfiguration,
  DescribeDBSubnetGroupsCommandInput,
  DescribeDBSubnetGroupsCommandOutput,
  NonNullable<DescribeDBSubnetGroupsCommandOutput["DBSubnetGroups"]>[number]
>(DocDBClient, DescribeDBSubnetGroupsCommand, "Marker", "Marker", "MaxRecords", "DBSubnetGroups");
