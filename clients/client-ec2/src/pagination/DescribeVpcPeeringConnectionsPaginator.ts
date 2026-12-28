// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVpcPeeringConnectionsCommand,
  DescribeVpcPeeringConnectionsCommandInput,
  DescribeVpcPeeringConnectionsCommandOutput,
} from "../commands/DescribeVpcPeeringConnectionsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVpcPeeringConnections: (
  config: EC2PaginationConfiguration,
  input: DescribeVpcPeeringConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVpcPeeringConnectionsCommandOutput, NonNullable<DescribeVpcPeeringConnectionsCommandOutput["VpcPeeringConnections"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVpcPeeringConnectionsCommandInput,
  DescribeVpcPeeringConnectionsCommandOutput,
  NonNullable<DescribeVpcPeeringConnectionsCommandOutput["VpcPeeringConnections"]>[number]
>(EC2Client, DescribeVpcPeeringConnectionsCommand, "NextToken", "NextToken", "MaxResults", "VpcPeeringConnections");
