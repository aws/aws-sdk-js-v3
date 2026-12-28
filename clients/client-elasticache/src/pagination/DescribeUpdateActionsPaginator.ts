// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeUpdateActionsCommand,
  DescribeUpdateActionsCommandInput,
  DescribeUpdateActionsCommandOutput,
} from "../commands/DescribeUpdateActionsCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeUpdateActions: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeUpdateActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeUpdateActionsCommandOutput, NonNullable<DescribeUpdateActionsCommandOutput["UpdateActions"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeUpdateActionsCommandInput,
  DescribeUpdateActionsCommandOutput,
  NonNullable<DescribeUpdateActionsCommandOutput["UpdateActions"]>[number]
>(ElastiCacheClient, DescribeUpdateActionsCommand, "Marker", "Marker", "MaxRecords", "UpdateActions");
