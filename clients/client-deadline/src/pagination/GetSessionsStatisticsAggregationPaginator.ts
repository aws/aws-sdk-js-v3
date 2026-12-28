// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetSessionsStatisticsAggregationCommand,
  GetSessionsStatisticsAggregationCommandInput,
  GetSessionsStatisticsAggregationCommandOutput,
} from "../commands/GetSessionsStatisticsAggregationCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetSessionsStatisticsAggregation: (
  config: DeadlinePaginationConfiguration,
  input: GetSessionsStatisticsAggregationCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetSessionsStatisticsAggregationCommandOutput, NonNullable<GetSessionsStatisticsAggregationCommandOutput["statistics"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  GetSessionsStatisticsAggregationCommandInput,
  GetSessionsStatisticsAggregationCommandOutput,
  NonNullable<GetSessionsStatisticsAggregationCommandOutput["statistics"]>[number]
>(DeadlineClient, GetSessionsStatisticsAggregationCommand, "nextToken", "nextToken", "maxResults", "statistics");
