// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSnapshotCopyGrantsCommand,
  DescribeSnapshotCopyGrantsCommandInput,
  DescribeSnapshotCopyGrantsCommandOutput,
} from "../commands/DescribeSnapshotCopyGrantsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSnapshotCopyGrants: (
  config: RedshiftPaginationConfiguration,
  input: DescribeSnapshotCopyGrantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSnapshotCopyGrantsCommandOutput, NonNullable<DescribeSnapshotCopyGrantsCommandOutput["SnapshotCopyGrants"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeSnapshotCopyGrantsCommandInput,
  DescribeSnapshotCopyGrantsCommandOutput,
  NonNullable<DescribeSnapshotCopyGrantsCommandOutput["SnapshotCopyGrants"]>[number]
>(RedshiftClient, DescribeSnapshotCopyGrantsCommand, "Marker", "Marker", "MaxRecords", "SnapshotCopyGrants");
