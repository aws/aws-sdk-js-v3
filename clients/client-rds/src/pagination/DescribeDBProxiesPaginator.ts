// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBProxiesCommand,
  DescribeDBProxiesCommandInput,
  DescribeDBProxiesCommandOutput,
} from "../commands/DescribeDBProxiesCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBProxies: (
  config: RDSPaginationConfiguration,
  input: DescribeDBProxiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBProxiesCommandOutput, NonNullable<DescribeDBProxiesCommandOutput["DBProxies"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBProxiesCommandInput,
  DescribeDBProxiesCommandOutput,
  NonNullable<DescribeDBProxiesCommandOutput["DBProxies"]>[number]
>(RDSClient, DescribeDBProxiesCommand, "Marker", "Marker", "MaxRecords", "DBProxies");
