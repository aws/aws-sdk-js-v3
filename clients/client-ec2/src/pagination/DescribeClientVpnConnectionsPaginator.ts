// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClientVpnConnectionsCommand,
  DescribeClientVpnConnectionsCommandInput,
  DescribeClientVpnConnectionsCommandOutput,
} from "../commands/DescribeClientVpnConnectionsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClientVpnConnections: (
  config: EC2PaginationConfiguration,
  input: DescribeClientVpnConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClientVpnConnectionsCommandOutput, NonNullable<DescribeClientVpnConnectionsCommandOutput["Connections"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeClientVpnConnectionsCommandInput,
  DescribeClientVpnConnectionsCommandOutput,
  NonNullable<DescribeClientVpnConnectionsCommandOutput["Connections"]>[number]
>(EC2Client, DescribeClientVpnConnectionsCommand, "NextToken", "NextToken", "MaxResults", "Connections");
