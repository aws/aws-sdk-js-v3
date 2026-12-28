// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeHostsCommand,
  DescribeHostsCommandInput,
  DescribeHostsCommandOutput,
} from "../commands/DescribeHostsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeHosts: (
  config: EC2PaginationConfiguration,
  input: DescribeHostsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeHostsCommandOutput, NonNullable<DescribeHostsCommandOutput["Hosts"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeHostsCommandInput,
  DescribeHostsCommandOutput,
  NonNullable<DescribeHostsCommandOutput["Hosts"]>[number]
>(EC2Client, DescribeHostsCommand, "NextToken", "NextToken", "MaxResults", "Hosts");
