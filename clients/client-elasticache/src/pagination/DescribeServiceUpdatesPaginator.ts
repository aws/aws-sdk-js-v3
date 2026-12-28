// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeServiceUpdatesCommand,
  DescribeServiceUpdatesCommandInput,
  DescribeServiceUpdatesCommandOutput,
} from "../commands/DescribeServiceUpdatesCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeServiceUpdates: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeServiceUpdatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeServiceUpdatesCommandOutput, NonNullable<DescribeServiceUpdatesCommandOutput["ServiceUpdates"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeServiceUpdatesCommandInput,
  DescribeServiceUpdatesCommandOutput,
  NonNullable<DescribeServiceUpdatesCommandOutput["ServiceUpdates"]>[number]
>(ElastiCacheClient, DescribeServiceUpdatesCommand, "Marker", "Marker", "MaxRecords", "ServiceUpdates");
