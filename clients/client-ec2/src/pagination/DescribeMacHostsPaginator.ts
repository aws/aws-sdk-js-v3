// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMacHostsCommand,
  DescribeMacHostsCommandInput,
  DescribeMacHostsCommandOutput,
} from "../commands/DescribeMacHostsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMacHosts: (
  config: EC2PaginationConfiguration,
  input: DescribeMacHostsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMacHostsCommandOutput, NonNullable<DescribeMacHostsCommandOutput["MacHosts"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeMacHostsCommandInput,
  DescribeMacHostsCommandOutput,
  NonNullable<DescribeMacHostsCommandOutput["MacHosts"]>[number]
>(EC2Client, DescribeMacHostsCommand, "NextToken", "NextToken", "MaxResults", "MacHosts");
