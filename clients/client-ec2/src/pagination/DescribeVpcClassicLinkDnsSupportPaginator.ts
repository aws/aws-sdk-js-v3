// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVpcClassicLinkDnsSupportCommand,
  DescribeVpcClassicLinkDnsSupportCommandInput,
  DescribeVpcClassicLinkDnsSupportCommandOutput,
} from "../commands/DescribeVpcClassicLinkDnsSupportCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVpcClassicLinkDnsSupport: (
  config: EC2PaginationConfiguration,
  input: DescribeVpcClassicLinkDnsSupportCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVpcClassicLinkDnsSupportCommandOutput, NonNullable<DescribeVpcClassicLinkDnsSupportCommandOutput["Vpcs"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVpcClassicLinkDnsSupportCommandInput,
  DescribeVpcClassicLinkDnsSupportCommandOutput,
  NonNullable<DescribeVpcClassicLinkDnsSupportCommandOutput["Vpcs"]>[number]
>(EC2Client, DescribeVpcClassicLinkDnsSupportCommand, "NextToken", "NextToken", "MaxResults", "Vpcs");
