// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeInstanceImageMetadataCommand,
  DescribeInstanceImageMetadataCommandInput,
  DescribeInstanceImageMetadataCommandOutput,
} from "../commands/DescribeInstanceImageMetadataCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeInstanceImageMetadata: (
  config: EC2PaginationConfiguration,
  input: DescribeInstanceImageMetadataCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeInstanceImageMetadataCommandOutput, NonNullable<DescribeInstanceImageMetadataCommandOutput["InstanceImageMetadata"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeInstanceImageMetadataCommandInput,
  DescribeInstanceImageMetadataCommandOutput,
  NonNullable<DescribeInstanceImageMetadataCommandOutput["InstanceImageMetadata"]>[number]
>(EC2Client, DescribeInstanceImageMetadataCommand, "NextToken", "NextToken", "MaxResults", "InstanceImageMetadata");
