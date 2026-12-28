// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVpcEndpointConnectionsCommand,
  DescribeVpcEndpointConnectionsCommandInput,
  DescribeVpcEndpointConnectionsCommandOutput,
} from "../commands/DescribeVpcEndpointConnectionsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVpcEndpointConnections: (
  config: EC2PaginationConfiguration,
  input: DescribeVpcEndpointConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVpcEndpointConnectionsCommandOutput, NonNullable<DescribeVpcEndpointConnectionsCommandOutput["VpcEndpointConnections"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVpcEndpointConnectionsCommandInput,
  DescribeVpcEndpointConnectionsCommandOutput,
  NonNullable<DescribeVpcEndpointConnectionsCommandOutput["VpcEndpointConnections"]>[number]
>(EC2Client, DescribeVpcEndpointConnectionsCommand, "NextToken", "NextToken", "MaxResults", "VpcEndpointConnections");
