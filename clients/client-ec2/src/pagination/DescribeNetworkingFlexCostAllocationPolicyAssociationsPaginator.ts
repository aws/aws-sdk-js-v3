// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeNetworkingFlexCostAllocationPolicyAssociationsCommand,
  DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandInput,
  DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandOutput,
} from "../commands/DescribeNetworkingFlexCostAllocationPolicyAssociationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeNetworkingFlexCostAllocationPolicyAssociations: (
  config: EC2PaginationConfiguration,
  input: DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandOutput, NonNullable<DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandOutput["FcaPolicyAssociations"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandInput,
  DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandOutput,
  NonNullable<DescribeNetworkingFlexCostAllocationPolicyAssociationsCommandOutput["FcaPolicyAssociations"]>[number]
>(EC2Client, DescribeNetworkingFlexCostAllocationPolicyAssociationsCommand, "NextToken", "NextToken", "MaxResults", "FcaPolicyAssociations");
