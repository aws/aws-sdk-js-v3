// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSnapshotSchedulesCommand,
  DescribeSnapshotSchedulesCommandInput,
  DescribeSnapshotSchedulesCommandOutput,
} from "../commands/DescribeSnapshotSchedulesCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSnapshotSchedules: (
  config: RedshiftPaginationConfiguration,
  input: DescribeSnapshotSchedulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSnapshotSchedulesCommandOutput, NonNullable<DescribeSnapshotSchedulesCommandOutput["SnapshotSchedules"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeSnapshotSchedulesCommandInput,
  DescribeSnapshotSchedulesCommandOutput,
  NonNullable<DescribeSnapshotSchedulesCommandOutput["SnapshotSchedules"]>[number]
>(RedshiftClient, DescribeSnapshotSchedulesCommand, "Marker", "Marker", "MaxRecords", "SnapshotSchedules");
