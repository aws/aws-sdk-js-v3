// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVolumesCommand,
  DescribeVolumesCommandInput,
  DescribeVolumesCommandOutput,
} from "../commands/DescribeVolumesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVolumes: (
  config: EC2PaginationConfiguration,
  input: DescribeVolumesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVolumesCommandOutput, NonNullable<DescribeVolumesCommandOutput["Volumes"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVolumesCommandInput,
  DescribeVolumesCommandOutput,
  NonNullable<DescribeVolumesCommandOutput["Volumes"]>[number]
>(EC2Client, DescribeVolumesCommand, "NextToken", "NextToken", "MaxResults", "Volumes");
