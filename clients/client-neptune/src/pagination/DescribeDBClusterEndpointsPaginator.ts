// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterEndpointsCommand,
  DescribeDBClusterEndpointsCommandInput,
  DescribeDBClusterEndpointsCommandOutput,
} from "../commands/DescribeDBClusterEndpointsCommand";
import { NeptuneClient } from "../NeptuneClient";
import type { NeptunePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterEndpoints: (
  config: NeptunePaginationConfiguration,
  input: DescribeDBClusterEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterEndpointsCommandOutput, NonNullable<DescribeDBClusterEndpointsCommandOutput["DBClusterEndpoints"]>[number]> = createPaginator<
  NeptunePaginationConfiguration,
  DescribeDBClusterEndpointsCommandInput,
  DescribeDBClusterEndpointsCommandOutput,
  NonNullable<DescribeDBClusterEndpointsCommandOutput["DBClusterEndpoints"]>[number]
>(NeptuneClient, DescribeDBClusterEndpointsCommand, "Marker", "Marker", "MaxRecords", "DBClusterEndpoints");
