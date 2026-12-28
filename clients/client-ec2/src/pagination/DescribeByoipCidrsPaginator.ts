// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeByoipCidrsCommand,
  DescribeByoipCidrsCommandInput,
  DescribeByoipCidrsCommandOutput,
} from "../commands/DescribeByoipCidrsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeByoipCidrs: (
  config: EC2PaginationConfiguration,
  input: DescribeByoipCidrsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeByoipCidrsCommandOutput, NonNullable<DescribeByoipCidrsCommandOutput["ByoipCidrs"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeByoipCidrsCommandInput,
  DescribeByoipCidrsCommandOutput,
  NonNullable<DescribeByoipCidrsCommandOutput["ByoipCidrs"]>[number]
>(EC2Client, DescribeByoipCidrsCommand, "NextToken", "NextToken", "MaxResults", "ByoipCidrs");
