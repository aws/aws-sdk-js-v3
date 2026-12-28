// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeConfigurationAggregatorSourcesStatusCommand,
  DescribeConfigurationAggregatorSourcesStatusCommandInput,
  DescribeConfigurationAggregatorSourcesStatusCommandOutput,
} from "../commands/DescribeConfigurationAggregatorSourcesStatusCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeConfigurationAggregatorSourcesStatus: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeConfigurationAggregatorSourcesStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeConfigurationAggregatorSourcesStatusCommandOutput, NonNullable<DescribeConfigurationAggregatorSourcesStatusCommandOutput["AggregatedSourceStatusList"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeConfigurationAggregatorSourcesStatusCommandInput,
  DescribeConfigurationAggregatorSourcesStatusCommandOutput,
  NonNullable<DescribeConfigurationAggregatorSourcesStatusCommandOutput["AggregatedSourceStatusList"]>[number]
>(ConfigServiceClient, DescribeConfigurationAggregatorSourcesStatusCommand, "NextToken", "NextToken", "Limit", "AggregatedSourceStatusList");
