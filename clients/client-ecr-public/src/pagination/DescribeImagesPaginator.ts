// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeImagesCommand,
  DescribeImagesCommandInput,
  DescribeImagesCommandOutput,
} from "../commands/DescribeImagesCommand";
import { ECRPUBLICClient } from "../ECRPUBLICClient";
import type { ECRPUBLICPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeImages: (
  config: ECRPUBLICPaginationConfiguration,
  input: DescribeImagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeImagesCommandOutput, NonNullable<DescribeImagesCommandOutput["imageDetails"]>[number]> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  DescribeImagesCommandInput,
  DescribeImagesCommandOutput,
  NonNullable<DescribeImagesCommandOutput["imageDetails"]>[number]
>(ECRPUBLICClient, DescribeImagesCommand, "nextToken", "nextToken", "maxResults", "imageDetails");
