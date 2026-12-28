// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRetentionConfigurationsCommand,
  DescribeRetentionConfigurationsCommandInput,
  DescribeRetentionConfigurationsCommandOutput,
} from "../commands/DescribeRetentionConfigurationsCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRetentionConfigurations: (
  config: ConfigServicePaginationConfiguration,
  input: DescribeRetentionConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRetentionConfigurationsCommandOutput, NonNullable<DescribeRetentionConfigurationsCommandOutput["RetentionConfigurations"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  DescribeRetentionConfigurationsCommandInput,
  DescribeRetentionConfigurationsCommandOutput,
  NonNullable<DescribeRetentionConfigurationsCommandOutput["RetentionConfigurations"]>[number]
>(ConfigServiceClient, DescribeRetentionConfigurationsCommand, "NextToken", "NextToken", "", "RetentionConfigurations");
