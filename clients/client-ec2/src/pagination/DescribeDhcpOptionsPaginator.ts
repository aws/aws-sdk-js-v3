// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDhcpOptionsCommand,
  DescribeDhcpOptionsCommandInput,
  DescribeDhcpOptionsCommandOutput,
} from "../commands/DescribeDhcpOptionsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDhcpOptions: (
  config: EC2PaginationConfiguration,
  input: DescribeDhcpOptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDhcpOptionsCommandOutput, NonNullable<DescribeDhcpOptionsCommandOutput["DhcpOptions"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeDhcpOptionsCommandInput,
  DescribeDhcpOptionsCommandOutput,
  NonNullable<DescribeDhcpOptionsCommandOutput["DhcpOptions"]>[number]
>(EC2Client, DescribeDhcpOptionsCommand, "NextToken", "NextToken", "MaxResults", "DhcpOptions");
