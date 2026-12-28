// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeImageScanFindingsCommand,
  DescribeImageScanFindingsCommandInput,
  DescribeImageScanFindingsCommandOutput,
} from "../commands/DescribeImageScanFindingsCommand";
import { ECRPUBLICClient } from "../ECRPUBLICClient";
import type { ECRPUBLICPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeImageScanFindings: (
  config: ECRPUBLICPaginationConfiguration,
  input: DescribeImageScanFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeImageScanFindingsCommandOutput, NonNullable<NonNullable<DescribeImageScanFindingsCommandOutput["imageScanFindings"]>["findings"]>[number]> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  DescribeImageScanFindingsCommandInput,
  DescribeImageScanFindingsCommandOutput,
  NonNullable<NonNullable<DescribeImageScanFindingsCommandOutput["imageScanFindings"]>["findings"]>[number]
>(ECRPUBLICClient, DescribeImageScanFindingsCommand, "nextToken", "nextToken", "maxResults", "imageScanFindings.findings");
