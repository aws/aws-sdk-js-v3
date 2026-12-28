// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeScheduledInstanceAvailabilityCommand,
  DescribeScheduledInstanceAvailabilityCommandInput,
  DescribeScheduledInstanceAvailabilityCommandOutput,
} from "../commands/DescribeScheduledInstanceAvailabilityCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeScheduledInstanceAvailability: (
  config: EC2PaginationConfiguration,
  input: DescribeScheduledInstanceAvailabilityCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeScheduledInstanceAvailabilityCommandOutput, NonNullable<DescribeScheduledInstanceAvailabilityCommandOutput["ScheduledInstanceAvailabilitySet"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeScheduledInstanceAvailabilityCommandInput,
  DescribeScheduledInstanceAvailabilityCommandOutput,
  NonNullable<DescribeScheduledInstanceAvailabilityCommandOutput["ScheduledInstanceAvailabilitySet"]>[number]
>(EC2Client, DescribeScheduledInstanceAvailabilityCommand, "NextToken", "NextToken", "MaxResults", "ScheduledInstanceAvailabilitySet");
