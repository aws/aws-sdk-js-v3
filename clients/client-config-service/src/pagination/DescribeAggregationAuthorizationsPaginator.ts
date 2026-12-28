// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAggregationAuthorizationsCommand,
  DescribeAggregationAuthorizationsCommandInput,
  DescribeAggregationAuthorizationsCommandOutput,
} from "../commands/DescribeAggregationAuthorizationsCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAggregationAuthorizations: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeAggregationAuthorizationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAggregationAuthorizationsCommandOutput, NonNullable<DescribeAggregationAuthorizationsCommandOutput["AggregationAuthorizations"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeAggregationAuthorizationsCommandInput,
  DescribeAggregationAuthorizationsCommandOutput,
  NonNullable<DescribeAggregationAuthorizationsCommandOutput["AggregationAuthorizations"]>[number]
>(ConfigServiceClient, DescribeAggregationAuthorizationsCommand, "NextToken", "NextToken", "Limit", "AggregationAuthorizations");
