// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterEndpointsCommand,
  DescribeDBClusterEndpointsCommandInput,
  DescribeDBClusterEndpointsCommandOutput,
} from "../commands/DescribeDBClusterEndpointsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterEndpoints: (
  config: RDSPaginationConfiguration,
  input: DescribeDBClusterEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterEndpointsCommandOutput, NonNullable<DescribeDBClusterEndpointsCommandOutput["DBClusterEndpoints"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterEndpointsCommandInput,
  DescribeDBClusterEndpointsCommandOutput,
  NonNullable<DescribeDBClusterEndpointsCommandOutput["DBClusterEndpoints"]>[number]
>(RDSClient, DescribeDBClusterEndpointsCommand, "Marker", "Marker", "MaxRecords", "DBClusterEndpoints");
