// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<DescribeImageScanFindingsCommandOutput> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  DescribeImageScanFindingsCommandInput,
  DescribeImageScanFindingsCommandOutput
>(ECRPUBLICClient, DescribeImageScanFindingsCommand, "nextToken", "nextToken", "maxResults");
