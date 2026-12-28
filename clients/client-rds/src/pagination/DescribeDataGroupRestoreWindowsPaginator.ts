// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<DescribeDataGroupRestoreWindowsCommandOutput, NonNullable<DescribeDataGroupRestoreWindowsCommandOutput["DataGroupRestoreWindows"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDataGroupRestoreWindowsCommandInput,
  DescribeDataGroupRestoreWindowsCommandOutput,
  NonNullable<DescribeDataGroupRestoreWindowsCommandOutput["DataGroupRestoreWindows"]>[number]
>(RDSClient, DescribeDataGroupRestoreWindowsCommand, "Marker", "Marker", "MaxRecords", "DataGroupRestoreWindows");
