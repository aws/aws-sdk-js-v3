// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeImageReferencesCommand,
  DescribeImageReferencesCommandInput,
  DescribeImageReferencesCommandOutput,
} from "../commands/DescribeImageReferencesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeImageReferences: (
  config: EC2PaginationConfiguration,
  input: DescribeImageReferencesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeImageReferencesCommandOutput, NonNullable<DescribeImageReferencesCommandOutput["ImageReferences"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeImageReferencesCommandInput,
  DescribeImageReferencesCommandOutput,
  NonNullable<DescribeImageReferencesCommandOutput["ImageReferences"]>[number]
>(EC2Client, DescribeImageReferencesCommand, "NextToken", "NextToken", "MaxResults", "ImageReferences");
