// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVolumesModificationsCommand,
  DescribeVolumesModificationsCommandInput,
  DescribeVolumesModificationsCommandOutput,
} from "../commands/DescribeVolumesModificationsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVolumesModifications: (
  config: EC2PaginationConfiguration,
  input: DescribeVolumesModificationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVolumesModificationsCommandOutput, NonNullable<DescribeVolumesModificationsCommandOutput["VolumesModifications"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVolumesModificationsCommandInput,
  DescribeVolumesModificationsCommandOutput,
  NonNullable<DescribeVolumesModificationsCommandOutput["VolumesModifications"]>[number]
>(EC2Client, DescribeVolumesModificationsCommand, "NextToken", "NextToken", "MaxResults", "VolumesModifications");
