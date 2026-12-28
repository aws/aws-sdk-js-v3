// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEventsCommand,
  DescribeEventsCommandInput,
  DescribeEventsCommandOutput,
} from "../commands/DescribeEventsCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEvents: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEventsCommandOutput, NonNullable<DescribeEventsCommandOutput["Events"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeEventsCommandInput,
  DescribeEventsCommandOutput,
  NonNullable<DescribeEventsCommandOutput["Events"]>[number]
>(ElastiCacheClient, DescribeEventsCommand, "Marker", "Marker", "MaxRecords", "Events");
