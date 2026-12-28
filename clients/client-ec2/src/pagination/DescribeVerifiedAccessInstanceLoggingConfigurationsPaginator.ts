// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVerifiedAccessInstanceLoggingConfigurationsCommand,
  DescribeVerifiedAccessInstanceLoggingConfigurationsCommandInput,
  DescribeVerifiedAccessInstanceLoggingConfigurationsCommandOutput,
} from "../commands/DescribeVerifiedAccessInstanceLoggingConfigurationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVerifiedAccessInstanceLoggingConfigurations: (
  config: EC2PaginationConfiguration,
  input: DescribeVerifiedAccessInstanceLoggingConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVerifiedAccessInstanceLoggingConfigurationsCommandOutput, NonNullable<DescribeVerifiedAccessInstanceLoggingConfigurationsCommandOutput["LoggingConfigurations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVerifiedAccessInstanceLoggingConfigurationsCommandInput,
  DescribeVerifiedAccessInstanceLoggingConfigurationsCommandOutput,
  NonNullable<DescribeVerifiedAccessInstanceLoggingConfigurationsCommandOutput["LoggingConfigurations"]>[number]
>(EC2Client, DescribeVerifiedAccessInstanceLoggingConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "LoggingConfigurations");
