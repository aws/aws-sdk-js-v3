// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClusterDbRevisionsCommand,
  DescribeClusterDbRevisionsCommandInput,
  DescribeClusterDbRevisionsCommandOutput,
} from "../commands/DescribeClusterDbRevisionsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClusterDbRevisions: (
  config: RedshiftPaginationConfiguration,
  input: DescribeClusterDbRevisionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClusterDbRevisionsCommandOutput, NonNullable<DescribeClusterDbRevisionsCommandOutput["ClusterDbRevisions"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeClusterDbRevisionsCommandInput,
  DescribeClusterDbRevisionsCommandOutput,
  NonNullable<DescribeClusterDbRevisionsCommandOutput["ClusterDbRevisions"]>[number]
>(RedshiftClient, DescribeClusterDbRevisionsCommand, "Marker", "Marker", "MaxRecords", "ClusterDbRevisions");
