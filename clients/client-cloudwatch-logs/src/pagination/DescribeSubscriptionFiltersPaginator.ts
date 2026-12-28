// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  DescribeSubscriptionFiltersCommand,
  DescribeSubscriptionFiltersCommandInput,
  DescribeSubscriptionFiltersCommandOutput,
} from "../commands/DescribeSubscriptionFiltersCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSubscriptionFilters: (
  config: CloudWatchLogsPaginationConfiguration,
  input: DescribeSubscriptionFiltersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSubscriptionFiltersCommandOutput, NonNullable<DescribeSubscriptionFiltersCommandOutput["subscriptionFilters"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  DescribeSubscriptionFiltersCommandInput,
  DescribeSubscriptionFiltersCommandOutput,
  NonNullable<DescribeSubscriptionFiltersCommandOutput["subscriptionFilters"]>[number]
>(CloudWatchLogsClient, DescribeSubscriptionFiltersCommand, "nextToken", "nextToken", "limit", "subscriptionFilters");
