// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVpcEndpointServiceConfigurationsCommand,
  DescribeVpcEndpointServiceConfigurationsCommandInput,
  DescribeVpcEndpointServiceConfigurationsCommandOutput,
} from "../commands/DescribeVpcEndpointServiceConfigurationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVpcEndpointServiceConfigurations: (
  config: EC2PaginationConfiguration,
  input: DescribeVpcEndpointServiceConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVpcEndpointServiceConfigurationsCommandOutput, NonNullable<DescribeVpcEndpointServiceConfigurationsCommandOutput["ServiceConfigurations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVpcEndpointServiceConfigurationsCommandInput,
  DescribeVpcEndpointServiceConfigurationsCommandOutput,
  NonNullable<DescribeVpcEndpointServiceConfigurationsCommandOutput["ServiceConfigurations"]>[number]
>(EC2Client, DescribeVpcEndpointServiceConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "ServiceConfigurations");
