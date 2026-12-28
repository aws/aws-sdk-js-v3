// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<DescribeSecondaryNetworkAclAssociationsCommandOutput, NonNullable<DescribeSecondaryNetworkAclAssociationsCommandOutput["SecondaryNetworkAclAssociations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeSecondaryNetworkAclAssociationsCommandInput,
  DescribeSecondaryNetworkAclAssociationsCommandOutput,
  NonNullable<DescribeSecondaryNetworkAclAssociationsCommandOutput["SecondaryNetworkAclAssociations"]>[number]
>(EC2Client, DescribeSecondaryNetworkAclAssociationsCommand, "NextToken", "NextToken", "MaxResults", "SecondaryNetworkAclAssociations");
