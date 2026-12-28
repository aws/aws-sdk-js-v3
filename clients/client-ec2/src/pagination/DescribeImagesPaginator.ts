// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeImagesCommand,
  DescribeImagesCommandInput,
  DescribeImagesCommandOutput,
} from "../commands/DescribeImagesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeImages: (
  config: EC2PaginationConfiguration,
  input: DescribeImagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeImagesCommandOutput, NonNullable<DescribeImagesCommandOutput["Images"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeImagesCommandInput,
  DescribeImagesCommandOutput,
  NonNullable<DescribeImagesCommandOutput["Images"]>[number]
>(EC2Client, DescribeImagesCommand, "NextToken", "NextToken", "MaxResults", "Images");
