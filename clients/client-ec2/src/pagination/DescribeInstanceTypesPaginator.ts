// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstanceTypesCommand,
  DescribeInstanceTypesCommandInput,
  DescribeInstanceTypesCommandOutput,
} from "../commands/DescribeInstanceTypesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstanceTypes: (
  config: EC2PaginationConfiguration,
  input: DescribeInstanceTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstanceTypesCommandOutput, NonNullable<DescribeInstanceTypesCommandOutput["InstanceTypes"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeInstanceTypesCommandInput,
  DescribeInstanceTypesCommandOutput,
  NonNullable<DescribeInstanceTypesCommandOutput["InstanceTypes"]>[number]
>(EC2Client, DescribeInstanceTypesCommand, "NextToken", "NextToken", "MaxResults", "InstanceTypes");
