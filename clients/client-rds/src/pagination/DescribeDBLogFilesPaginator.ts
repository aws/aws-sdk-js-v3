// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBLogFilesCommand,
  DescribeDBLogFilesCommandInput,
  DescribeDBLogFilesCommandOutput,
} from "../commands/DescribeDBLogFilesCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBLogFiles: (
  config: RDSPaginationConfiguration,
  input: DescribeDBLogFilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBLogFilesCommandOutput, NonNullable<DescribeDBLogFilesCommandOutput["DescribeDBLogFiles"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBLogFilesCommandInput,
  DescribeDBLogFilesCommandOutput,
  NonNullable<DescribeDBLogFilesCommandOutput["DescribeDBLogFiles"]>[number]
>(RDSClient, DescribeDBLogFilesCommand, "Marker", "Marker", "MaxRecords", "DescribeDBLogFiles");
