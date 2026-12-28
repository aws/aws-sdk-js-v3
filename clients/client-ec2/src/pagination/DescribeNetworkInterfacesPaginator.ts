// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeNetworkInterfacesCommand,
  DescribeNetworkInterfacesCommandInput,
  DescribeNetworkInterfacesCommandOutput,
} from "../commands/DescribeNetworkInterfacesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeNetworkInterfaces: (
  config: EC2PaginationConfiguration,
  input: DescribeNetworkInterfacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeNetworkInterfacesCommandOutput, NonNullable<DescribeNetworkInterfacesCommandOutput["NetworkInterfaces"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeNetworkInterfacesCommandInput,
  DescribeNetworkInterfacesCommandOutput,
  NonNullable<DescribeNetworkInterfacesCommandOutput["NetworkInterfaces"]>[number]
>(EC2Client, DescribeNetworkInterfacesCommand, "NextToken", "NextToken", "MaxResults", "NetworkInterfaces");
