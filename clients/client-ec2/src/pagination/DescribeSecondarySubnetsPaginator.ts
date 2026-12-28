// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSecondarySubnetsCommand,
  DescribeSecondarySubnetsCommandInput,
  DescribeSecondarySubnetsCommandOutput,
} from "../commands/DescribeSecondarySubnetsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSecondarySubnets: (
  config: EC2PaginationConfiguration,
  input: DescribeSecondarySubnetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSecondarySubnetsCommandOutput, NonNullable<DescribeSecondarySubnetsCommandOutput["SecondarySubnets"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSecondarySubnetsCommandInput,
  DescribeSecondarySubnetsCommandOutput,
  NonNullable<DescribeSecondarySubnetsCommandOutput["SecondarySubnets"]>[number]
>(EC2Client, DescribeSecondarySubnetsCommand, "NextToken", "NextToken", "MaxResults", "SecondarySubnets");
