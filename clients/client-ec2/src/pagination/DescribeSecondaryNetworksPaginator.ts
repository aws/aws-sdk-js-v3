// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSecondaryNetworksCommand,
  DescribeSecondaryNetworksCommandInput,
  DescribeSecondaryNetworksCommandOutput,
} from "../commands/DescribeSecondaryNetworksCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSecondaryNetworks: (
  config: EC2PaginationConfiguration,
  input: DescribeSecondaryNetworksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSecondaryNetworksCommandOutput, NonNullable<DescribeSecondaryNetworksCommandOutput["SecondaryNetworks"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSecondaryNetworksCommandInput,
  DescribeSecondaryNetworksCommandOutput,
  NonNullable<DescribeSecondaryNetworksCommandOutput["SecondaryNetworks"]>[number]
>(EC2Client, DescribeSecondaryNetworksCommand, "NextToken", "NextToken", "MaxResults", "SecondaryNetworks");
