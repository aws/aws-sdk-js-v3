// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeImagesCommand,
  DescribeImagesCommandInput,
  DescribeImagesCommandOutput,
} from "../commands/DescribeImagesCommand";
import { ECRClient } from "../ECRClient";
import type { ECRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeImages: (
  config: ECRPaginationConfiguration,
  input: DescribeImagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeImagesCommandOutput, NonNullable<DescribeImagesCommandOutput["imageDetails"]>[number]> = createPaginator<
  ECRPaginationConfiguration,
  DescribeImagesCommandInput,
  DescribeImagesCommandOutput,
  NonNullable<DescribeImagesCommandOutput["imageDetails"]>[number]
>(ECRClient, DescribeImagesCommand, "nextToken", "nextToken", "maxResults", "imageDetails");
