// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEntitledImagesCommand,
  DescribeEntitledImagesCommandInput,
  DescribeEntitledImagesCommandOutput,
} from "../commands/DescribeEntitledImagesCommand";
import { ECRPUBLICClient } from "../ECRPUBLICClient";
import type { ECRPUBLICPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEntitledImages: (
  config: ECRPUBLICPaginationConfiguration,
  input: DescribeEntitledImagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEntitledImagesCommandOutput, NonNullable<DescribeEntitledImagesCommandOutput["imageDetails"]>[number]> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  DescribeEntitledImagesCommandInput,
  DescribeEntitledImagesCommandOutput,
  NonNullable<DescribeEntitledImagesCommandOutput["imageDetails"]>[number]
>(ECRPUBLICClient, DescribeEntitledImagesCommand, "nextToken", "nextToken", "maxResults", "imageDetails");
