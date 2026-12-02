// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  DescribeDataGroupRestoreWindowsCommand,
  DescribeDataGroupRestoreWindowsCommandInput,
  DescribeDataGroupRestoreWindowsCommandOutput,
} from "../commands/DescribeDataGroupRestoreWindowsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDataGroupRestoreWindows: (
  config: RDSPaginationConfiguration,
  input: DescribeDataGroupRestoreWindowsCommandInput,
  ...rest: any[]
) => Paginator<DescribeDataGroupRestoreWindowsCommandOutput> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDataGroupRestoreWindowsCommandInput,
  DescribeDataGroupRestoreWindowsCommandOutput
>(RDSClient, DescribeDataGroupRestoreWindowsCommand, "Marker", "Marker", "MaxRecords");
