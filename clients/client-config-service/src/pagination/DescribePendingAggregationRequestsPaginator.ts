// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribePendingAggregationRequestsCommand,
  DescribePendingAggregationRequestsCommandInput,
  DescribePendingAggregationRequestsCommandOutput,
} from "../commands/DescribePendingAggregationRequestsCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribePendingAggregationRequests: (
  config: ConfigServicePaginationConfiguration,
  input: DescribePendingAggregationRequestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribePendingAggregationRequestsCommandOutput, NonNullable<DescribePendingAggregationRequestsCommandOutput["PendingAggregationRequests"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribePendingAggregationRequestsCommandInput,
  DescribePendingAggregationRequestsCommandOutput,
  NonNullable<DescribePendingAggregationRequestsCommandOutput["PendingAggregationRequests"]>[number]
>(ConfigServiceClient, DescribePendingAggregationRequestsCommand, "NextToken", "NextToken", "Limit", "PendingAggregationRequests");
