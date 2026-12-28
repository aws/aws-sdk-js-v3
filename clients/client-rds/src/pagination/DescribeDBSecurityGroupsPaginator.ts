// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBSecurityGroupsCommand,
  DescribeDBSecurityGroupsCommandInput,
  DescribeDBSecurityGroupsCommandOutput,
} from "../commands/DescribeDBSecurityGroupsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBSecurityGroups: (
  config: RDSPaginationConfiguration,
  input: DescribeDBSecurityGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBSecurityGroupsCommandOutput, NonNullable<DescribeDBSecurityGroupsCommandOutput["DBSecurityGroups"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBSecurityGroupsCommandInput,
  DescribeDBSecurityGroupsCommandOutput,
  NonNullable<DescribeDBSecurityGroupsCommandOutput["DBSecurityGroups"]>[number]
>(RDSClient, DescribeDBSecurityGroupsCommand, "Marker", "Marker", "MaxRecords", "DBSecurityGroups");
