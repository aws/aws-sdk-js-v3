// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstanceCreditSpecificationsCommand,
  DescribeInstanceCreditSpecificationsCommandInput,
  DescribeInstanceCreditSpecificationsCommandOutput,
} from "../commands/DescribeInstanceCreditSpecificationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstanceCreditSpecifications: (
  config: EC2PaginationConfiguration,
  input: DescribeInstanceCreditSpecificationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstanceCreditSpecificationsCommandOutput, NonNullable<DescribeInstanceCreditSpecificationsCommandOutput["InstanceCreditSpecifications"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeInstanceCreditSpecificationsCommandInput,
  DescribeInstanceCreditSpecificationsCommandOutput,
  NonNullable<DescribeInstanceCreditSpecificationsCommandOutput["InstanceCreditSpecifications"]>[number]
>(EC2Client, DescribeInstanceCreditSpecificationsCommand, "NextToken", "NextToken", "MaxResults", "InstanceCreditSpecifications");
