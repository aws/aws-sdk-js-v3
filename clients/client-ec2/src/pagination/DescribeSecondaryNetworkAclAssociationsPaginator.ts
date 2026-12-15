// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  DescribeSecondaryNetworkAclAssociationsCommand,
  DescribeSecondaryNetworkAclAssociationsCommandInput,
  DescribeSecondaryNetworkAclAssociationsCommandOutput,
} from "../commands/DescribeSecondaryNetworkAclAssociationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSecondaryNetworkAclAssociations: (
  config: EC2PaginationConfiguration,
  input: DescribeSecondaryNetworkAclAssociationsCommandInput,
  ...rest: any[]
) => Paginator<DescribeSecondaryNetworkAclAssociationsCommandOutput> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSecondaryNetworkAclAssociationsCommandInput,
  DescribeSecondaryNetworkAclAssociationsCommandOutput
>(EC2Client, DescribeSecondaryNetworkAclAssociationsCommand, "NextToken", "NextToken", "MaxResults");
