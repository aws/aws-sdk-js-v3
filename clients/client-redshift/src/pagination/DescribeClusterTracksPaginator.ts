// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClusterTracksCommand,
  DescribeClusterTracksCommandInput,
  DescribeClusterTracksCommandOutput,
} from "../commands/DescribeClusterTracksCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClusterTracks: (
  config: RedshiftPaginationConfiguration,
  input: DescribeClusterTracksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClusterTracksCommandOutput, NonNullable<DescribeClusterTracksCommandOutput["MaintenanceTracks"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeClusterTracksCommandInput,
  DescribeClusterTracksCommandOutput,
  NonNullable<DescribeClusterTracksCommandOutput["MaintenanceTracks"]>[number]
>(RedshiftClient, DescribeClusterTracksCommand, "Marker", "Marker", "MaxRecords", "MaintenanceTracks");
