// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeFastSnapshotRestoresCommand,
  DescribeFastSnapshotRestoresCommandInput,
  DescribeFastSnapshotRestoresCommandOutput,
} from "../commands/DescribeFastSnapshotRestoresCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeFastSnapshotRestores: (
  config: EC2PaginationConfiguration,
  input: DescribeFastSnapshotRestoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeFastSnapshotRestoresCommandOutput, NonNullable<DescribeFastSnapshotRestoresCommandOutput["FastSnapshotRestores"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeFastSnapshotRestoresCommandInput,
  DescribeFastSnapshotRestoresCommandOutput,
  NonNullable<DescribeFastSnapshotRestoresCommandOutput["FastSnapshotRestores"]>[number]
>(EC2Client, DescribeFastSnapshotRestoresCommand, "NextToken", "NextToken", "MaxResults", "FastSnapshotRestores");
