// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClientVpnTargetNetworksCommand,
  DescribeClientVpnTargetNetworksCommandInput,
  DescribeClientVpnTargetNetworksCommandOutput,
} from "../commands/DescribeClientVpnTargetNetworksCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClientVpnTargetNetworks: (
  config: EC2PaginationConfiguration,
  input: DescribeClientVpnTargetNetworksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClientVpnTargetNetworksCommandOutput, NonNullable<DescribeClientVpnTargetNetworksCommandOutput["ClientVpnTargetNetworks"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeClientVpnTargetNetworksCommandInput,
  DescribeClientVpnTargetNetworksCommandOutput,
  NonNullable<DescribeClientVpnTargetNetworksCommandOutput["ClientVpnTargetNetworks"]>[number]
>(EC2Client, DescribeClientVpnTargetNetworksCommand, "NextToken", "NextToken", "MaxResults", "ClientVpnTargetNetworks");
