// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterGroupsCommand,
  DescribeDBClusterGroupsCommandInput,
  DescribeDBClusterGroupsCommandOutput,
} from "../commands/DescribeDBClusterGroupsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterGroups: (
  config: RDSPaginationConfiguration,
  input: DescribeDBClusterGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterGroupsCommandOutput, NonNullable<DescribeDBClusterGroupsCommandOutput["DBClusterGroups"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterGroupsCommandInput,
  DescribeDBClusterGroupsCommandOutput,
  NonNullable<DescribeDBClusterGroupsCommandOutput["DBClusterGroups"]>[number]
>(RDSClient, DescribeDBClusterGroupsCommand, "Marker", "Marker", "MaxRecords", "DBClusterGroups");
