// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBProxyTargetsCommand,
  DescribeDBProxyTargetsCommandInput,
  DescribeDBProxyTargetsCommandOutput,
} from "../commands/DescribeDBProxyTargetsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBProxyTargets: (
  config: RDSPaginationConfiguration,
  input: DescribeDBProxyTargetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBProxyTargetsCommandOutput, NonNullable<DescribeDBProxyTargetsCommandOutput["Targets"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBProxyTargetsCommandInput,
  DescribeDBProxyTargetsCommandOutput,
  NonNullable<DescribeDBProxyTargetsCommandOutput["Targets"]>[number]
>(RDSClient, DescribeDBProxyTargetsCommand, "Marker", "Marker", "MaxRecords", "Targets");
