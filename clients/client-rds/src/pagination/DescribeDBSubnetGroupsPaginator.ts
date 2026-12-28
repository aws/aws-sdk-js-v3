// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBSubnetGroupsCommand,
  DescribeDBSubnetGroupsCommandInput,
  DescribeDBSubnetGroupsCommandOutput,
} from "../commands/DescribeDBSubnetGroupsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBSubnetGroups: (
  config: RDSPaginationConfiguration,
  input: DescribeDBSubnetGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBSubnetGroupsCommandOutput, NonNullable<DescribeDBSubnetGroupsCommandOutput["DBSubnetGroups"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBSubnetGroupsCommandInput,
  DescribeDBSubnetGroupsCommandOutput,
  NonNullable<DescribeDBSubnetGroupsCommandOutput["DBSubnetGroups"]>[number]
>(RDSClient, DescribeDBSubnetGroupsCommand, "Marker", "Marker", "MaxRecords", "DBSubnetGroups");
