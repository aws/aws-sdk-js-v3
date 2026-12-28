// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReservedInstancesModificationsCommand,
  DescribeReservedInstancesModificationsCommandInput,
  DescribeReservedInstancesModificationsCommandOutput,
} from "../commands/DescribeReservedInstancesModificationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReservedInstancesModifications: (
  config: EC2PaginationConfiguration,
  input: DescribeReservedInstancesModificationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReservedInstancesModificationsCommandOutput, NonNullable<DescribeReservedInstancesModificationsCommandOutput["ReservedInstancesModifications"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeReservedInstancesModificationsCommandInput,
  DescribeReservedInstancesModificationsCommandOutput,
  NonNullable<DescribeReservedInstancesModificationsCommandOutput["ReservedInstancesModifications"]>[number]
>(EC2Client, DescribeReservedInstancesModificationsCommand, "NextToken", "NextToken", "", "ReservedInstancesModifications");
