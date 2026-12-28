// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBProxyEndpointsCommand,
  DescribeDBProxyEndpointsCommandInput,
  DescribeDBProxyEndpointsCommandOutput,
} from "../commands/DescribeDBProxyEndpointsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBProxyEndpoints: (
  config: RDSPaginationConfiguration,
  input: DescribeDBProxyEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBProxyEndpointsCommandOutput, NonNullable<DescribeDBProxyEndpointsCommandOutput["DBProxyEndpoints"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBProxyEndpointsCommandInput,
  DescribeDBProxyEndpointsCommandOutput,
  NonNullable<DescribeDBProxyEndpointsCommandOutput["DBProxyEndpoints"]>[number]
>(RDSClient, DescribeDBProxyEndpointsCommand, "Marker", "Marker", "MaxRecords", "DBProxyEndpoints");
