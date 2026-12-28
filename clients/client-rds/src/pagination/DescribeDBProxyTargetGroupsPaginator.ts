// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBProxyTargetGroupsCommand,
  DescribeDBProxyTargetGroupsCommandInput,
  DescribeDBProxyTargetGroupsCommandOutput,
} from "../commands/DescribeDBProxyTargetGroupsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBProxyTargetGroups: (
  config: RDSPaginationConfiguration,
  input: DescribeDBProxyTargetGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBProxyTargetGroupsCommandOutput, NonNullable<DescribeDBProxyTargetGroupsCommandOutput["TargetGroups"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBProxyTargetGroupsCommandInput,
  DescribeDBProxyTargetGroupsCommandOutput,
  NonNullable<DescribeDBProxyTargetGroupsCommandOutput["TargetGroups"]>[number]
>(RDSClient, DescribeDBProxyTargetGroupsCommand, "Marker", "Marker", "MaxRecords", "TargetGroups");
