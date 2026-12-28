// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeConfigurationAggregatorsCommand,
  DescribeConfigurationAggregatorsCommandInput,
  DescribeConfigurationAggregatorsCommandOutput,
} from "../commands/DescribeConfigurationAggregatorsCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeConfigurationAggregators: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeConfigurationAggregatorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeConfigurationAggregatorsCommandOutput, NonNullable<DescribeConfigurationAggregatorsCommandOutput["ConfigurationAggregators"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeConfigurationAggregatorsCommandInput,
  DescribeConfigurationAggregatorsCommandOutput,
  NonNullable<DescribeConfigurationAggregatorsCommandOutput["ConfigurationAggregators"]>[number]
>(ConfigServiceClient, DescribeConfigurationAggregatorsCommand, "NextToken", "NextToken", "Limit", "ConfigurationAggregators");
