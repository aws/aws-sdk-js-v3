// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeServerlessCachesCommand,
  DescribeServerlessCachesCommandInput,
  DescribeServerlessCachesCommandOutput,
} from "../commands/DescribeServerlessCachesCommand";
import { ElastiCacheClient } from "../ElastiCacheClient";
import type { ElastiCachePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeServerlessCaches: (
  config: ElastiCachePaginationConfiguration,
  input: DescribeServerlessCachesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeServerlessCachesCommandOutput, NonNullable<DescribeServerlessCachesCommandOutput["ServerlessCaches"]>[number]> = createPaginator<
  ElastiCachePaginationConfiguration,
  DescribeServerlessCachesCommandInput,
  DescribeServerlessCachesCommandOutput,
  NonNullable<DescribeServerlessCachesCommandOutput["ServerlessCaches"]>[number]
>(ElastiCacheClient, DescribeServerlessCachesCommand, "NextToken", "NextToken", "MaxResults", "ServerlessCaches");
