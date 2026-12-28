// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterSnapshotDataGroupsCommand,
  DescribeDBClusterSnapshotDataGroupsCommandInput,
  DescribeDBClusterSnapshotDataGroupsCommandOutput,
} from "../commands/DescribeDBClusterSnapshotDataGroupsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterSnapshotDataGroups: (
  config: RDSPaginationConfiguration,
  input: DescribeDBClusterSnapshotDataGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterSnapshotDataGroupsCommandOutput, NonNullable<DescribeDBClusterSnapshotDataGroupsCommandOutput["DBClusterSnapshotDataGroups"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterSnapshotDataGroupsCommandInput,
  DescribeDBClusterSnapshotDataGroupsCommandOutput,
  NonNullable<DescribeDBClusterSnapshotDataGroupsCommandOutput["DBClusterSnapshotDataGroups"]>[number]
>(RDSClient, DescribeDBClusterSnapshotDataGroupsCommand, "Marker", "Marker", "MaxRecords", "DBClusterSnapshotDataGroups");
