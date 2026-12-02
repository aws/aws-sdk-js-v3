// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<DescribeDBClusterSnapshotDataGroupsCommandOutput> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterSnapshotDataGroupsCommandInput,
  DescribeDBClusterSnapshotDataGroupsCommandOutput
>(RDSClient, DescribeDBClusterSnapshotDataGroupsCommand, "Marker", "Marker", "MaxRecords");
