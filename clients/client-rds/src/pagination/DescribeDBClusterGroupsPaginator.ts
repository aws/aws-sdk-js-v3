// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<DescribeDBClusterGroupsCommandOutput> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterGroupsCommandInput,
  DescribeDBClusterGroupsCommandOutput
>(RDSClient, DescribeDBClusterGroupsCommand, "Marker", "Marker", "MaxRecords");
