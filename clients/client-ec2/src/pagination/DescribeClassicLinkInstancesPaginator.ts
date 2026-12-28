// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClassicLinkInstancesCommand,
  DescribeClassicLinkInstancesCommandInput,
  DescribeClassicLinkInstancesCommandOutput,
} from "../commands/DescribeClassicLinkInstancesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClassicLinkInstances: (
  config: EC2PaginationConfiguration,
  input: DescribeClassicLinkInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClassicLinkInstancesCommandOutput, NonNullable<DescribeClassicLinkInstancesCommandOutput["Instances"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeClassicLinkInstancesCommandInput,
  DescribeClassicLinkInstancesCommandOutput,
  NonNullable<DescribeClassicLinkInstancesCommandOutput["Instances"]>[number]
>(EC2Client, DescribeClassicLinkInstancesCommand, "NextToken", "NextToken", "MaxResults", "Instances");
