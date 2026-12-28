// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClusterSubnetGroupsCommand,
  DescribeClusterSubnetGroupsCommandInput,
  DescribeClusterSubnetGroupsCommandOutput,
} from "../commands/DescribeClusterSubnetGroupsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClusterSubnetGroups: (
  config: RedshiftPaginationConfiguration,
  input: DescribeClusterSubnetGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClusterSubnetGroupsCommandOutput, NonNullable<DescribeClusterSubnetGroupsCommandOutput["ClusterSubnetGroups"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeClusterSubnetGroupsCommandInput,
  DescribeClusterSubnetGroupsCommandOutput,
  NonNullable<DescribeClusterSubnetGroupsCommandOutput["ClusterSubnetGroups"]>[number]
>(RedshiftClient, DescribeClusterSubnetGroupsCommand, "Marker", "Marker", "MaxRecords", "ClusterSubnetGroups");
