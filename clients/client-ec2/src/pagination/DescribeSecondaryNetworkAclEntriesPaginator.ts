// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  DescribeSecondaryNetworkAclEntriesCommand,
  DescribeSecondaryNetworkAclEntriesCommandInput,
  DescribeSecondaryNetworkAclEntriesCommandOutput,
} from "../commands/DescribeSecondaryNetworkAclEntriesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSecondaryNetworkAclEntries: (
  config: EC2PaginationConfiguration,
  input: DescribeSecondaryNetworkAclEntriesCommandInput,
  ...rest: any[]
) => Paginator<DescribeSecondaryNetworkAclEntriesCommandOutput> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSecondaryNetworkAclEntriesCommandInput,
  DescribeSecondaryNetworkAclEntriesCommandOutput
>(EC2Client, DescribeSecondaryNetworkAclEntriesCommand, "NextToken", "NextToken", "MaxResults");
