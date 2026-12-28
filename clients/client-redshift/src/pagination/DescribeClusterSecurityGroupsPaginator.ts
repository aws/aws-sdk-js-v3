// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClusterSecurityGroupsCommand,
  DescribeClusterSecurityGroupsCommandInput,
  DescribeClusterSecurityGroupsCommandOutput,
} from "../commands/DescribeClusterSecurityGroupsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClusterSecurityGroups: (
  config: RedshiftPaginationConfiguration,
  input: DescribeClusterSecurityGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClusterSecurityGroupsCommandOutput, NonNullable<DescribeClusterSecurityGroupsCommandOutput["ClusterSecurityGroups"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeClusterSecurityGroupsCommandInput,
  DescribeClusterSecurityGroupsCommandOutput,
  NonNullable<DescribeClusterSecurityGroupsCommandOutput["ClusterSecurityGroups"]>[number]
>(RedshiftClient, DescribeClusterSecurityGroupsCommand, "Marker", "Marker", "MaxRecords", "ClusterSecurityGroups");
